import { v4 as uuidv4 } from 'uuid';
import {
  scoreMatch,
  filterCandidates,
  isItemIdentityCompatible,
} from './matching/index.js';
import {
  matchRepository,
  lostReportRepository,
  foundReportRepository,
  notificationRepository,
} from '../repositories/index.js';
import { MATCH_STATUS } from '../models/constants.js';

export class MatchingService {
  /**
   * Compares two individual reports using the strict Item Identity Gate
   * and 6-factor weighted scoring.
   * 
   * @param {object} lostReport 
   * @param {object} foundReport 
   * @returns {object|null} Evaluation result
   */
  compareReports(lostReport, foundReport) {
    if (!lostReport || !foundReport) return null;
    return scoreMatch(lostReport, foundReport);
  }

  /**
   * Evaluates if item identity is compatible
   */
  isItemIdentityCompatible(foundReport, lostReport) {
    return isItemIdentityCompatible(foundReport, lostReport);
  }

  /**
   * Runs matching for a newly created or updated Lost Report.
   * Finds matching active Found Reports in MySQL.
   * 
   * @param {object} lostReport 
   * @returns {Promise<object[]>} List of valid, non-rejected matches
   */
  async runMatchingForLostReport(lostReport) {
    if (!lostReport) return [];

    const activeFound = await foundReportRepository.findActive();
    const candidateFound = filterCandidates(lostReport, activeFound);
    const validMatches = [];

    for (const found of candidateFound) {
      const matchResult = this.compareReports(lostReport, found);

      if (!matchResult) continue;

      if (!matchResult.compatible || matchResult.status === 'REJECTED') {
        console.log(
          `[MATCH REJECTED] ${matchResult.rejectionReason}: Found "${found.itemName}" vs Lost "${lostReport.itemName}"`
        );
        continue;
      }

      // Valid match (Score >= 50 and compatible)
      if (matchResult.overallScore >= 50) {
        const existing = await matchRepository.findOne(
          (m) =>
            String(m.lostReportId) === String(lostReport.id) &&
            String(m.foundReportId) === String(found.id)
        );

        let matchRecord;
        if (existing) {
          matchRecord = await matchRepository.update(existing.id, {
            ...matchResult,
            updatedAt: new Date().toISOString(),
          });
        } else {
          matchRecord = await matchRepository.create({
            id: `match_${uuidv4().substring(0, 8)}`,
            status: MATCH_STATUS.PENDING,
            ...matchResult,
            createdAt: new Date().toISOString(),
          });
        }

        validMatches.push(matchRecord);

        // Notify finder only for high confidence genuine matches (>= 75%)
        if (matchResult.overallScore >= 75 && found.finderId) {
          await notificationRepository.create({
            id: `notif_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
            userId: found.finderId,
            title: '✨ Potential Match Found',
            message: `We found a strong match (${matchResult.overallScore}%) for your found item: "${lostReport.itemName}".`,
            link: `/matches?foundId=${found.id}`,
            type: 'FINDER_MATCH',
            relatedReportId: lostReport.id,
            relatedMatchId: matchRecord.id,
            read: false,
            createdAt: new Date().toISOString(),
          });
        }
      }
    }

    return validMatches.sort((a, b) => b.overallScore - a.overallScore);
  }

  /**
   * Runs matching for a newly created or updated Found Report.
   * Finds matching active Lost Reports in MySQL.
   * 
   * @param {object} foundReport 
   * @returns {Promise<object[]>} List of valid, non-rejected matches
   */
  async runMatchingForFoundReport(foundReport) {
    if (!foundReport) return [];

    const activeLostRes = await lostReportRepository.findActive({ limit: 100 });
    const activeLost = activeLostRes.reports || [];
    const candidateLost = filterCandidates(foundReport, activeLost);
    const validMatches = [];

    for (const lost of candidateLost) {
      const matchResult = this.compareReports(lost, foundReport);

      if (!matchResult) continue;

      if (!matchResult.compatible || matchResult.status === 'REJECTED') {
        console.log(
          `[MATCH REJECTED] ${matchResult.rejectionReason}: Found "${foundReport.itemName}" vs Lost "${lost.itemName}"`
        );
        continue;
      }

      // Valid match (Score >= 50 and compatible)
      if (matchResult.overallScore >= 50) {
        const existing = await matchRepository.findOne(
          (m) =>
            String(m.lostReportId) === String(lost.id) &&
            String(m.foundReportId) === String(foundReport.id)
        );

        let matchRecord;
        if (existing) {
          matchRecord = await matchRepository.update(existing.id, {
            ...matchResult,
            updatedAt: new Date().toISOString(),
          });
        } else {
          matchRecord = await matchRepository.create({
            id: `match_${uuidv4().substring(0, 8)}`,
            status: MATCH_STATUS.PENDING,
            ...matchResult,
            createdAt: new Date().toISOString(),
          });
        }

        validMatches.push(matchRecord);

        // Notify finder
        if (matchResult.overallScore >= 75 && foundReport.finderId) {
          await notificationRepository.create({
            id: `notif_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
            userId: foundReport.finderId,
            title: '✨ Potential Match Found',
            message: `We found a ${matchResult.overallScore}% match for your found item: "${lost.itemName}".`,
            link: `/matches?foundId=${foundReport.id}`,
            type: 'FINDER_MATCH',
            relatedReportId: lost.id,
            relatedMatchId: matchRecord.id,
            read: false,
            createdAt: new Date().toISOString(),
          });
        }
      }
    }

    return validMatches.sort((a, b) => b.overallScore - a.overallScore);
  }
}

export const matchingService = new MatchingService();
