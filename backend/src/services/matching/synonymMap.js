/**
 * Safe Synonym Dictionary
 * 
 * Maps common campus item variations and spelling synonyms into canonical root terms.
 * Unsafe broad groups (e.g. Ring vs Watch or AirPods vs Watch) are strictly prohibited.
 */

export const SAFE_SYNONYMS = {
  // Phones
  phone: ['mobile', 'cellphone', 'smartphone', 'handset', 'iphone', 'android'],
  mobile: ['phone', 'smartphone', 'cellphone'],
  smartphone: ['phone', 'mobile'],
  iphone: ['apple phone', 'ios phone', 'phone'],

  // Earbuds
  airpods: ['airpod', 'earbuds', 'earbud', 'earphones', 'tws', 'wireless earbuds', 'apple airpods'],
  earbuds: ['earbud', 'earphones', 'earphone', 'airpods', 'headphones', 'tws'],
  headphones: ['headset', 'earphones', 'earbuds'],

  // Watches
  watch: ['wristwatch', 'wrist watch', 'analog watch', 'digital watch', 'timepiece', 'smartwatch'],
  smartwatch: ['smart watch', 'apple watch', 'galaxy watch', 'iwatch', 'watch'],
  wristwatch: ['watch', 'wrist watch'],

  // Laptops
  laptop: ['notebook', 'macbook', 'thinkpad', 'ultrabook', 'chromebook', 'windows laptop'],
  macbook: ['apple macbook', 'macbook air', 'macbook pro', 'laptop'],

  // Bags
  backpack: ['school bag', 'college bag', 'book bag', 'rucksack', 'knapsack', 'bagpack'],
  wallet: ['purse', 'billfold', 'money purse', 'cardholder'],
  purse: ['wallet', 'handbag', 'clutch'],

  // Personal items
  bottle: ['water bottle', 'flask', 'thermos', 'sipper', 'tumbler'],
  water_bottle: ['bottle', 'water bottle', 'flask', 'thermos', 'sipper'],
  key: ['keys', 'keychain', 'bike key', 'car key'],
  keys: ['key', 'keychain'],

  // ID Cards
  id_card: ['id', 'college id', 'student id', 'identity card', 'hall ticket'],
  id: ['id card', 'college id', 'identity card'],

  // Ring
  ring: ['finger ring', 'wedding ring', 'gold ring', 'silver ring', 'diamond ring'],
};

/**
 * Returns canonical term for a word if an exact or direct synonym exists.
 * @param {string} word 
 * @returns {string}
 */
export function getCanonicalSynonym(word) {
  if (!word) return '';
  const clean = word.toLowerCase().trim();
  for (const [canonical, synonyms] of Object.entries(SAFE_SYNONYMS)) {
    if (canonical === clean || synonyms.includes(clean)) {
      return canonical;
    }
  }
  return clean;
}
