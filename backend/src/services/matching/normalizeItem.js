/**
 * Item Name Normalization
 * 
 * Cleans and normalizes item name strings for accurate keyword extraction
 * and semantic matching.
 * Preserves meaningful numbers, product model tokens, and brand names.
 */

// Harmless filler / stop words to filter during comparison
const FILLER_WORDS = new Set([
  'a', 'an', 'the', 'my', 'our', 'i', 'in', 'on', 'at', 'near', 'by', 'of', 'for', 'with',
  'found', 'lost', 'item', 'something', 'please', 'help', 'brand', 'new', 'old', 'small',
  'large', 'medium', 'color', 'coloured', 'colored', 'one', 'two', 'this', 'that', 'zone',
]);

/**
 * Normalizes an item string:
 * - Trims whitespace
 * - Converts to lowercase
 * - Replaces hyphens and underscores with spaces (e.g. "AirPods-Pro" -> "airpods pro")
 * - Removes non-alphanumeric punctuation while keeping spaces and alphanumeric characters
 * - Normalizes multiple spaces to a single space
 * 
 * @param {string} str - Raw item name or description
 * @returns {string} Normalized string
 */
export function normalizeItemString(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .toLowerCase()
    .replace(/[-_]/g, ' ')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Tokenizes a string into meaningful words, filtering out common filler words.
 * Preserves product versions, models, and numbers (e.g. "15", "pro", "max", "s24").
 * 
 * @param {string} str - Input text
 * @returns {string[]} Array of cleaned tokens
 */
export function tokenizeItemString(str) {
  const normalized = normalizeItemString(str);
  if (!normalized) return [];
  return normalized
    .split(' ')
    .filter((token) => token.length > 0 && !FILLER_WORDS.has(token));
}
