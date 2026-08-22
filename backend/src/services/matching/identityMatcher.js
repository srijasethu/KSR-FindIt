/**
 * Hard Item Identity Gate & Compatibility Matcher
 * 
 * Determines whether two reports realistically describe the SAME PHYSICAL ITEM.
 * If incompatible, immediately gates and rejects the candidate (score = 0).
 */

import { extractItemIdentity } from './extractKeywords.js';
import { ITEM_TAXONOMY } from './itemTaxonomy.js';
import { normalizeItemString } from './normalizeItem.js';

/**
 * Computes Dice / Jaccard token overlap between two arrays of tokens
 */
function computeTokenOverlap(tokensA, tokensB) {
  if (!tokensA || !tokensB || tokensA.length === 0 || tokensB.length === 0) return 0;
  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  let intersection = 0;
  setA.forEach((token) => {
    if (setB.has(token)) intersection++;
  });
  const union = setA.size + setB.size - intersection;
  return union > 0 ? intersection / union : 0;
}

/**
 * Validates whether two reports pass the Item Identity Gate.
 * 
 * @param {object|string} foundReport - Found report object or name
 * @param {object|string} lostReport - Lost report object or name
 * @returns {object} Identity evaluation result
 */
export function isItemIdentityCompatible(foundReport, lostReport) {
  const foundId = extractItemIdentity(foundReport);
  const lostId = extractItemIdentity(lostReport);

  const foundType = foundId.detectedType;
  const lostType = lostId.detectedType;

  // 1. HARD GATE: Taxonomy Type Compatibility
  if (foundType && lostType) {
    const foundTypeDef = ITEM_TAXONOMY[foundType];
    const lostTypeDef = ITEM_TAXONOMY[lostType];

    const isCompatible =
      foundType === lostType ||
      (foundTypeDef?.compatibleTypes && foundTypeDef.compatibleTypes.includes(lostType)) ||
      (lostTypeDef?.compatibleTypes && lostTypeDef.compatibleTypes.includes(foundType));

    if (!isCompatible) {
      return {
        compatible: false,
        confidence: 0,
        foundType,
        lostType,
        matchedKeywords: [],
        reason: `Disjoint item types: Found (${foundType}) vs Lost (${lostType})`,
        rejectionReason: 'ITEM_IDENTITY_MISMATCH',
      };
    }
  }

  // 2. Fallback when one or both types are unclassified by taxonomy
  if (!foundType || !lostType) {
    const tokenSim = computeTokenOverlap(foundId.tokens, lostId.tokens);

    // If one type is strongly identified (e.g. Ring) and the other has 0 overlap with it, reject
    if (foundType && !lostType && !lostId.normalizedName.includes(foundType)) {
      const lostTokens = lostId.tokens;
      // Check if lost item is clearly a different recognized alias
      for (const [tKey, tDef] of Object.entries(ITEM_TAXONOMY)) {
        if (tKey !== foundType && tDef.aliases.some((a) => lostId.normalizedName.includes(a))) {
          return {
            compatible: false,
            confidence: 0,
            foundType,
            lostType: tKey,
            matchedKeywords: [],
            reason: `Disjoint item types: Found (${foundType}) vs Lost (${tKey})`,
            rejectionReason: 'ITEM_IDENTITY_MISMATCH',
          };
        }
      }
    }

    if (lostType && !foundType && !foundId.normalizedName.includes(lostType)) {
      for (const [tKey, tDef] of Object.entries(ITEM_TAXONOMY)) {
        if (tKey !== lostType && tDef.aliases.some((a) => foundId.normalizedName.includes(a))) {
          return {
            compatible: false,
            confidence: 0,
            foundType: tKey,
            lostType,
            matchedKeywords: [],
            reason: `Disjoint item types: Found (${tKey}) vs Lost (${lostType})`,
            rejectionReason: 'ITEM_IDENTITY_MISMATCH',
          };
        }
      }
    }

    // If both are completely unclassified and have 0 token similarity, reject
    if (!foundType && !lostType && tokenSim === 0) {
      return {
        compatible: false,
        confidence: 0,
        foundType: 'unknown',
        lostType: 'unknown',
        matchedKeywords: [],
        reason: 'Zero token similarity between unrecognized items',
        rejectionReason: 'INSUFFICIENT_EVIDENCE',
      };
    }
  }

  // 3. HARD GATE: Explicit Brand Conflict
  if (foundId.brand && lostId.brand && foundId.brand !== lostId.brand) {
    // Distinct conflicting brands for gadgets/tech/jewelry/watches are incompatible
    return {
      compatible: false,
      confidence: 0,
      foundType,
      lostType,
      matchedKeywords: [],
      reason: `Conflicting brands: Found (${foundId.brand}) vs Lost (${lostId.brand})`,
      rejectionReason: 'BRAND_MISMATCH',
    };
  }

  // 4. HARD GATE: Explicit Conflicting Flagship Models
  if (foundId.model && lostId.model) {
    const isSamsungFound = foundId.model.startsWith('s2') || foundId.model.includes('galaxy');
    const isIphoneLost = lostId.model.includes('iphone') || lostId.model.includes('15') || lostId.model.includes('14');
    const isIphoneFound = foundId.model.includes('iphone') || foundId.model.includes('15') || foundId.model.includes('14');
    const isSamsungLost = lostId.model.startsWith('s2') || lostId.model.includes('galaxy');

    if ((isSamsungFound && isIphoneLost) || (isIphoneFound && isSamsungLost)) {
      return {
        compatible: false,
        confidence: 0,
        foundType,
        lostType,
        matchedKeywords: [],
        reason: `Conflicting product models: Found (${foundId.model}) vs Lost (${lostId.model})`,
        rejectionReason: 'MODEL_MISMATCH',
      };
    }
  }

  // 5. Calculate Positive Item Identity Confidence Score (0.50 to 1.0)
  let confidence = 0.85; // Baseline for compatible types

  const matchedKeywords = [];
  if (foundType && lostType && foundType === lostType) {
    matchedKeywords.push(foundType);
  }

  // Brand matching bonus
  if (foundId.brand && lostId.brand && foundId.brand === lostId.brand) {
    confidence = Math.min(1.0, confidence + 0.10);
    matchedKeywords.push(foundId.brand);
  }

  // Model matching bonus
  if (foundId.model && lostId.model) {
    if (foundId.model === lostId.model || foundId.model.includes(lostId.model) || lostId.model.includes(foundId.model)) {
      confidence = Math.min(1.0, confidence + 0.05);
      matchedKeywords.push(foundId.model);
    }
  }

  // Color matching bonus/penalty
  if (foundId.color && lostId.color) {
    if (foundId.color === lostId.color) {
      confidence = Math.min(1.0, confidence + 0.05);
      matchedKeywords.push(foundId.color);
    }
  }

  // Material matching bonus
  if (foundId.material && lostId.material) {
    if (foundId.material === lostId.material) {
      confidence = Math.min(1.0, confidence + 0.05);
      matchedKeywords.push(foundId.material);
    }
  }

  return {
    compatible: true,
    confidence: Number(confidence.toFixed(2)),
    foundType: foundType || 'general',
    lostType: lostType || 'general',
    matchedKeywords,
    reason: 'Compatible item type and attributes',
  };
}
