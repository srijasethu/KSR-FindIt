/**
 * Description Similarity Matcher
 * 
 * Computes text token overlap between descriptions as secondary supporting evidence.
 * Incidental words in descriptions (e.g. "found near the watch shop" for a Ring)
 * are never permitted to override item identity.
 */

import { tokenizeItemString } from './normalizeItem.js';

/**
 * Computes semantic description similarity score.
 * 
 * @param {string} descA 
 * @param {string} descB 
 * @returns {number} Score from 0.0 to 1.0
 */
export function scoreDescriptionSimilarity(descA, descB) {
  if (!descA || !descB) return 0.4; // Neutral base when description is brief or omitted

  const tokensA = tokenizeItemString(descA);
  const tokensB = tokenizeItemString(descB);

  if (tokensA.length === 0 || tokensB.length === 0) return 0.4;

  const setA = new Set(tokensA);
  const setB = new Set(tokensB);

  let intersection = 0;
  setA.forEach((token) => {
    if (setB.has(token)) intersection++;
  });

  const union = setA.size + setB.size - intersection;
  if (union === 0) return 0.4;

  const sim = intersection / union;
  // Scale between 0.35 and 1.0
  return Number((0.35 + sim * 0.65).toFixed(2));
}
