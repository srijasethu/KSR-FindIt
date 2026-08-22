import { v4 as uuidv4 } from 'uuid';
import {
  matchRepository,
  lostReportRepository,
  foundReportRepository,
  conversationRepository,
  notificationRepository,
} from '../repositories/index.js';
import { notificationService } from '../services/notificationService.js';
import { matchingService } from '../services/matchingService.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { MATCH_STATUS, REPORT_STATUS } from '../models/constants.js';

export const getMyMatches = async (req, res, next) => {
  try {
    const { lostId, foundId } = req.query;

    if (lostId) {
      const lostReport = await lostReportRepository.findById(lostId);
      if (!lostReport) {
        return sendError(res, 'Lost report not found.', 'NOT_FOUND', 404);
      }
      const matches = await matchingService.runMatchingForLostReport(lostReport);
      return sendSuccess(res, { matches });
    }

    if (foundId) {
      const foundReport = await foundReportRepository.findById(foundId);
      if (!foundReport) {
        return sendError(res, 'Found report not found.', 'NOT_FOUND', 404);
      }
      const matches = await matchingService.runMatchingForFoundReport(foundReport);
      return sendSuccess(res, { matches });
    }

    // Default: Return all matches for current user
    const matches = await matchRepository.findForUser(
      req.user.id,
      lostReportRepository,
      foundReportRepository
    );

    return sendSuccess(res, { matches });
  } catch (error) {
    next(error);
  }
};

export const selectMatch = async (req, res, next) => {
  try {
    const { id } = req.params;
    const match = await matchRepository.findById(id);

    if (!match) {
      return sendError(res, 'Match record not found.', 'NOT_FOUND', 404);
    }

    const foundReport = await foundReportRepository.findById(match.foundReportId);
    const lostReport = await lostReportRepository.findById(match.lostReportId);

    if (!foundReport || !lostReport) {
      return sendError(res, 'Associated reports not found.', 'NOT_FOUND', 404);
    }

    // Safety Gate: Ensure item identity is compatible
    const idCheck = matchingService.isItemIdentityCompatible(foundReport, lostReport);
    if (!idCheck.compatible) {
      return sendError(res, 'Cannot select match: Item identity mismatch.', 'BAD_REQUEST', 400);
    }

    // Authorization: Only the finder can select this match
    if (String(foundReport.finderId) !== String(req.user.id) && req.user.role !== 'ADMIN') {
      return sendError(res, 'Only the finder can select this match.', 'FORBIDDEN', 403);
    }

    // Update match status
    const updatedMatch = await matchRepository.update(id, {
      status: MATCH_STATUS.SELECTED,
      selectedAt: new Date().toISOString(),
    });

    // Update report statuses
    await foundReportRepository.update(foundReport.id, {
      status: REPORT_STATUS.POSSIBLE_MATCH,
      linkedLostReportId: lostReport.id,
    });

    await lostReportRepository.update(lostReport.id, {
      status: REPORT_STATUS.POSSIBLE_MATCH,
    });

    // Create or retrieve conversation thread
    let conversation = await conversationRepository.findOne(
      (c) =>
        String(c.lostReportId) === String(lostReport.id) &&
        String(c.foundReportId) === String(foundReport.id)
    );

    if (!conversation) {
      conversation = await conversationRepository.create({
        id: `conv_${uuidv4().substring(0, 8)}`,
        matchId: id,
        lostReportId: lostReport.id,
        foundReportId: foundReport.id,
        lostItemName: lostReport.itemName,
        finderId: foundReport.finderId,
        finderName: foundReport.finderName || req.user.name,
        claimantId: lostReport.userId,
        claimantName: lostReport.userName,
        status: 'IN_PROGRESS',
        verificationRating: 'PENDING',
        handoverDetails: {
          locationId: 'sec_office',
          locationName: 'College Security Office (Main Gate)',
          finderConfirmed: false,
          ownerConfirmed: false,
          scheduledTime: 'Pending arrangement',
        },
        messages: [
          {
            id: `msg_${Date.now()}`,
            senderId: foundReport.finderId,
            senderName: foundReport.finderName || req.user.name,
            text: `Hi ${lostReport.userName}! I found an item matching your lost report for "${lostReport.itemName}" near ${foundReport.locationLabel}. Let me know your details to verify!`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isVerificationPrompt: true,
            createdAt: new Date().toISOString(),
          },
        ],
        createdAt: new Date().toISOString(),
        lastMessageAt: new Date().toISOString(),
      });
    }

    // Send minimal notification to lost item owner (deliberately reveals NO private found details!)
    await notificationService.sendMinimalMatchAlertToOwner(lostReport, foundReport, updatedMatch);

    return sendSuccess(
      res,
      { match: updatedMatch, conversation },
      200,
      'Match selected. Notification dispatched to item owner.'
    );
  } catch (error) {
    next(error);
  }
};
