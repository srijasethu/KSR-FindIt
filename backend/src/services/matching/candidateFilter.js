/**
 * Candidate Filtering Utility
 * 
 * Pre-filters candidate reports to eliminate inactive reports and obvious disjoint item types
 * before executing full multi-factor scoring.
 */

import { extractItemIdentity } from './extractKeywords.js';
import { ITEM_TAXONOMY } from './itemTaxonomy.js';

export function isReportActive(report) {
  if (!report) return false;
  const status = (report.status || '').toUpperCase();
  return status !== 'RESOLVED' && status !== 'DELETED' && status !== 'RETURNED' && status !== 'CLOSED';
}

/**
 * Filters list of candidate reports for matching.
 * 
 * @param {object} targetReport - Target report (Lost or Found)
 * @param {object[]} candidatePool - Array of candidate reports
 * @returns {object[]} Filtered candidate reports
 */
export function filterCandidates(targetReport, candidatePool = []) {
  if (!targetReport || !candidatePool || candidatePool.length === 0) return [];
  if (!isReportActive(targetReport)) return [];

  const targetId = extractItemIdentity(targetReport);
  const targetType = targetId.detectedType;
  const targetTypeDef = targetType ? ITEM_TAXONOMY[targetType] : null;

  return candidatePool.filter((candidate) => {
    // 1. Must be active
    if (!isReportActive(candidate)) return false;

    // 2. Do not match report with itself
    if (String(candidate.id) === String(targetReport.id)) return false;

    // 3. If target has a recognized taxonomy type, prune candidates with strictly incompatible recognized types
    if (targetType && targetTypeDef) {
      const candidateId = extractItemIdentity(candidate);
      const candidateType = candidateId.detectedType;

      if (candidateType && candidateType !== targetType) {
        const isCompatible =
          targetTypeDef.compatibleTypes && targetTypeDef.compatibleTypes.includes(candidateType);
        if (!isCompatible) {
          return false; // Disjoint candidate pruned early
        }
      }
    }

    return true;
  });
}
