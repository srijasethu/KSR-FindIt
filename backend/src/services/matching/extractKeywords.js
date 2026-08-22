/**
 * Structured Keyword & Identity Extraction
 * 
 * Extracts canonical taxonomy type, brand, model series, colors,
 * materials, and product tokens from item names and descriptions.
 */

import { normalizeItemString, tokenizeItemString } from './normalizeItem.js';
import { ITEM_TAXONOMY } from './itemTaxonomy.js';

// Recognized Brands
const KNOWN_BRANDS = [
  'apple', 'samsung', 'casio', 'fastrack', 'titan', 'boat', 'noise', 'oneplus',
  'sony', 'nike', 'puma', 'adidas', 'dell', 'hp', 'lenovo', 'asus', 'acer',
  'milton', 'tupperware', 'cello', 'parker', 'wildcraft', 'skybags', 'american tourister',
  'realme', 'redmi', 'xiaomi', 'vivo', 'oppo', 'google', 'motorola', 'fossil',
  'jbl', 'bose', 'fire boltt', 'fireboltt', 'boult', 'amazfit', 'logitech'
];

// Recognized Colors
const KNOWN_COLORS = [
  'black', 'white', 'gold', 'silver', 'rose gold', 'blue', 'navy blue', 'sky blue',
  'red', 'green', 'olive green', 'yellow', 'pink', 'purple', 'grey', 'gray',
  'space grey', 'brown', 'orange', 'maroon', 'tan', 'beige', 'cyan'
];

// Recognized Materials
const KNOWN_MATERIALS = [
  'gold', 'silver', 'diamond', 'leather', 'platinum', 'steel', 'stainless steel',
  'metal', 'plastic', 'silicone', 'rubber', 'cloth', 'denim', 'canvas', 'brass',
  'titanium', 'glass', 'wood'
];

// Recognized Product Models & Modifiers
const KNOWN_MODELS = [
  'pro 2', 'pro max', '15 pro max', '15 pro', '14 pro max', '14 pro', '13 pro max', '13 pro',
  'series 9', 'series 8', 'series 7', 'series 6', 'series 5', 'series 4', 'series 3', 'series 2',
  's24 ultra', 's24 plus', 's24', 's23 ultra', 's23', 's22 ultra', 's22', 's21',
  'iphone 15', 'iphone 14', 'iphone 13', 'iphone 12', 'iphone 11', 'iphone xr', 'iphone x',
  'fx 991es plus', 'fx 991ms', 'fx 991', 'fx 82ms', 'fx 82',
  'macbook air', 'macbook pro', 'macbook', 'ipad pro', 'ipad air', 'ipad mini', 'ipad',
  'pro', 'max', 'plus', 'ultra', 'mini', 'lite', 'se', 'm1', 'm2', 'm3'
];

/**
 * Detects the canonical taxonomy type for a given item string.
 * Uses multi-word phrase matching followed by single token matching.
 * 
 * @param {string} text - Cleaned item name
 * @param {string} category - Broad report category
 * @returns {string|null} Canonical taxonomy type key (e.g. 'ring', 'watch', 'earbuds', 'phone')
 */
export function detectTaxonomyType(text, category = '') {
  if (!text) return null;
  const normalized = normalizeItemString(text);

  // 1. Check exact multi-word alias matches first (longest phrases first)
  for (const [typeKey, typeDef] of Object.entries(ITEM_TAXONOMY)) {
    for (const alias of typeDef.aliases) {
      // Word-boundary aware check
      const regex = new RegExp(`\\b${alias.replace(/\s+/g, '\\s+')}\\b`, 'i');
      if (regex.test(normalized)) {
        return typeKey;
      }
    }
  }

  // 2. Check if single-word tokens directly identify a type
  const tokens = tokenizeItemString(normalized);
  for (const token of tokens) {
    for (const [typeKey, typeDef] of Object.entries(ITEM_TAXONOMY)) {
      if (typeDef.aliases.includes(token)) {
        return typeKey;
      }
    }
  }

  return null;
}

/**
 * Extracts structured identity fields from item name and metadata.
 * 
 * @param {object|string} itemInput - Item object or raw title
 * @param {string} category - Broad category name
 * @returns {object} Structured identity
 */
export function extractItemIdentity(itemInput, category = '') {
  const rawName = typeof itemInput === 'string' ? itemInput : itemInput?.itemName || itemInput?.name || '';
  const rawDesc = typeof itemInput === 'object' ? itemInput?.publicDescription || itemInput?.privateDescription || itemInput?.description || '' : '';
  const itemCategory = typeof itemInput === 'object' ? itemInput?.category || category : category;

  const normalizedName = normalizeItemString(rawName);
  const tokens = tokenizeItemString(normalizedName);
  const detectedType = detectTaxonomyType(normalizedName, itemCategory);

  // Extract Brand (from item name only, not from arbitrary description text to prevent false matches)
  let detectedBrand = null;
  for (const brand of KNOWN_BRANDS) {
    const regex = new RegExp(`\\b${brand.replace(/\s+/g, '\\s+')}\\b`, 'i');
    if (regex.test(normalizedName)) {
      detectedBrand = brand;
      break;
    }
  }

  // Extract Model (from item name)
  let detectedModel = null;
  for (const model of KNOWN_MODELS) {
    const regex = new RegExp(`\\b${model.replace(/\s+/g, '\\s+')}\\b`, 'i');
    if (regex.test(normalizedName)) {
      detectedModel = model;
      break;
    }
  }

  // Extract Color (from item name first, then description)
  let detectedColor = null;
  for (const color of KNOWN_COLORS) {
    const regex = new RegExp(`\\b${color.replace(/\s+/g, '\\s+')}\\b`, 'i');
    if (regex.test(normalizedName)) {
      detectedColor = color;
      break;
    }
  }
  if (!detectedColor && rawDesc) {
    const normDesc = normalizeItemString(rawDesc);
    for (const color of KNOWN_COLORS) {
      const regex = new RegExp(`\\b${color.replace(/\s+/g, '\\s+')}\\b`, 'i');
      if (regex.test(normDesc)) {
        detectedColor = color;
        break;
      }
    }
  }

  // Extract Material
  let detectedMaterial = null;
  for (const material of KNOWN_MATERIALS) {
    const regex = new RegExp(`\\b${material.replace(/\s+/g, '\\s+')}\\b`, 'i');
    if (regex.test(normalizedName)) {
      detectedMaterial = material;
      break;
    }
  }

  return {
    rawName,
    normalizedName,
    detectedType,
    brand: detectedBrand,
    model: detectedModel,
    color: detectedColor,
    material: detectedMaterial,
    tokens,
    category: itemCategory,
  };
}
