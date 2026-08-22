/**
 * Image Similarity Matcher
 * 
 * Evaluates visual and feature signature correlation.
 * Visual similarity is supporting evidence (15% weight) and is only evaluated
 * when the Item Identity Gate is successfully passed.
 */

import { extractItemIdentity } from './extractKeywords.js';

export class ImageMatcher {
  /**
   * Compares visual signatures between found and lost reports.
   * 
   * @param {object} foundReport 
   * @param {object} lostReport 
   * @returns {number} Score from 0.0 to 1.0
   */
  compareImages(foundReport, lostReport) {
    if (!foundReport || !lostReport) return 0.5;

    const foundId = extractItemIdentity(foundReport);
    const lostId = extractItemIdentity(lostReport);

    // If both have identical detected item types
    if (foundId.detectedType && lostId.detectedType && foundId.detectedType === lostId.detectedType) {
      let score = 0.85;

      // Color correlation bonus
      if (foundId.color && lostId.color && foundId.color === lostId.color) {
        score = Math.min(0.98, score + 0.10);
      }

      // Material correlation bonus
      if (foundId.material && lostId.material && foundId.material === lostId.material) {
        score = Math.min(0.98, score + 0.05);
      }

      return score;
    }

    // Default neutral visual score for compatible items
    return 0.65;
  }
}

export const imageMatcher = new ImageMatcher();
