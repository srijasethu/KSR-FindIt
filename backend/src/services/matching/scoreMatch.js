/**
 * Match Scoring Engine & Gatekeeper
 * 
 * Enforces the Hard Item Identity Gate before performing weighted multi-factor scoring.
 * 
 * Weights:
 * - Item Identity: 35%
 * - Location Proximity: 20%
 * - Visual Similarity: 15%
 * - Time Proximity: 10%
 * - Category Compatibility: 10%
 * - Description Similarity: 10%
 */

import { isItemIdentityCompatible } from './identityMatcher.js';
import { calculateDistanceMeters, scoreLocationProximity } from './locationMatcher.js';
import { scoreTimeProximity } from './timeMatcher.js';
import { scoreDescriptionSimilarity } from './descriptionMatcher.js';
import { imageMatcher } from './imageMatcher.js';

/**
 * Evaluates and scores the relationship between a Lost Report and a Found Report.
 * 
 * @param {object} lostReport 
 * @param {object} foundReport 
 * @returns {object} Comprehensive match evaluation
 */
export function scoreMatch(lostReport, foundReport) {
  if (!lostReport || !foundReport) return null;

  // 1. HARD GATE: Item Identity Compatibility
  const identityResult = isItemIdentityCompatible(foundReport, lostReport);

  if (!identityResult.compatible) {
    return {
      compatible: false,
      lostReportId: lostReport.id,
      foundReportId: foundReport.id,
      lostReport,
      foundReport,
      overallScore: 0,
      matchStrength: 'NO_MATCH',
      status: 'REJECTED',
      rejectionReason: identityResult.rejectionReason || 'ITEM_IDENTITY_MISMATCH',
      reason: identityResult.reason,
      identityResult,
      scores: {
        itemIdentity: 0,
        location: 0,
        image: 0,
        time: 0,
        category: 0,
        description: 0,
      },
      distanceMeters: 0,
      locationSummary: 'Item identity incompatible',
      timeDifferenceText: 'Rejected',
      calculatedAt: new Date().toISOString(),
    };
  }

  // 2. Compute Individual Dimension Scores (Only reached if identity gate passes)
  const identityScore = identityResult.confidence; // 0.50 - 1.00

  // Location Proximity (20% weight)
  const distanceMeters = calculateDistanceMeters(
    lostReport.latitude,
    lostReport.longitude,
    foundReport.latitude,
    foundReport.longitude
  );
  const locResult = scoreLocationProximity(distanceMeters, lostReport.locationLabel);
  const locationScore = locResult.score;

  // Image Similarity (15% weight)
  const imageScore = imageMatcher.compareImages(foundReport, lostReport);

  // Time Proximity (10% weight)
  const timeResult = scoreTimeProximity(
    lostReport.lostDate,
    lostReport.lostTime,
    foundReport.foundDate,
    foundReport.foundTime
  );
  const timeScore = timeResult.score;

  // Category Match (10% weight)
  const categoryMatch = lostReport.category && foundReport.category && lostReport.category === foundReport.category;
  const categoryScore = categoryMatch ? 1.0 : 0.6; // 0.6 fallback if categories slightly differ in spelling

  // Description Similarity (10% weight)
  const descriptionScore = scoreDescriptionSimilarity(
    lostReport.publicDescription || lostReport.description,
    foundReport.privateDescription || foundReport.description
  );

  // 3. Combined Weighted Calculation (Sum = 100%)
  const overallNormalized =
    identityScore * 0.35 +
    locationScore * 0.20 +
    imageScore * 0.15 +
    timeScore * 0.10 +
    categoryScore * 0.10 +
    descriptionScore * 0.10;

  const overallScore = Math.round(overallNormalized * 100);

  // 4. Status & Strength Classification
  let matchStrength = 'NO_MATCH';
  let status = 'NO_MATCH';

  if (overallScore >= 85) {
    matchStrength = 'HIGHEST_CONFIDENCE';
    status = 'POSSIBLE_MATCH';
  } else if (overallScore >= 70) {
    matchStrength = 'STRONG_MATCH';
    status = 'POSSIBLE_MATCH';
  } else if (overallScore >= 50) {
    matchStrength = 'POSSIBLE_MATCH';
    status = 'POSSIBLE_MATCH';
  }

  return {
    compatible: true,
    lostReportId: lostReport.id,
    foundReportId: foundReport.id,
    lostReport,
    foundReport,
    overallScore,
    matchStrength,
    status,
    identityResult,
    scores: {
      itemIdentity: Math.round(identityScore * 100),
      location: Math.round(locationScore * 100),
      image: Math.round(imageScore * 100),
      time: Math.round(timeScore * 100),
      category: Math.round(categoryScore * 100),
      description: Math.round(descriptionScore * 100),
    },
    distanceMeters,
    locationSummary: locResult.summary,
    timeDifferenceText: timeResult.timeDifferenceText,
    calculatedAt: new Date().toISOString(),
  };
}
