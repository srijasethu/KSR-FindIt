/**
 * Item Taxonomy & Disjoint Family Definitions
 * 
 * Defines strict canonical item types, their recognized aliases, and compatibility rules.
 * Distinct item types in the same category (e.g. Ring vs Watch in Accessories) are
 * strictly partitioned to prevent false matches.
 */

export const ITEM_TAXONOMY = {
  // ELECTRONICS
  phone: {
    category: 'Electronics',
    aliases: ['phone', 'mobile', 'smartphone', 'cellphone', 'iphone', 'android', 'galaxy phone', 'oneplus', 'pixel'],
    compatibleTypes: ['phone'],
  },
  laptop: {
    category: 'Electronics',
    aliases: ['laptop', 'notebook', 'macbook', 'macbook air', 'macbook pro', 'thinkpad', 'chromebook', 'ultrabook', 'windows laptop'],
    compatibleTypes: ['laptop'],
  },
  tablet: {
    category: 'Electronics',
    aliases: ['tablet', 'ipad', 'ipad pro', 'ipad air', 'tab', 'galaxy tab'],
    compatibleTypes: ['tablet'],
  },
  earbuds: {
    category: 'Electronics',
    aliases: ['airpods', 'airpod', 'earbuds', 'earbud', 'earphones', 'earphone', 'airpods pro', 'galaxy buds', 'tws', 'headphones', 'headphone', 'headset', 'neckband'],
    compatibleTypes: ['earbuds'],
  },
  smartwatch: {
    category: 'Electronics',
    aliases: ['smartwatch', 'smart watch', 'apple watch', 'galaxy watch', 'iwatch', 'fitbit', 'smart band', 'fitness band'],
    compatibleTypes: ['smartwatch', 'watch'],
  },
  watch: {
    category: 'Accessories',
    aliases: ['watch', 'wristwatch', 'wrist watch', 'analog watch', 'digital watch', 'casio watch', 'titan watch', 'fastrack watch', 'chronograph', 'timepiece'],
    compatibleTypes: ['watch', 'smartwatch'],
  },
  calculator: {
    category: 'Electronics',
    aliases: ['calculator', 'scientific calculator', 'fx991', 'fx 991', 'casio calculator', 'calc'],
    compatibleTypes: ['calculator'],
  },
  charger: {
    category: 'Electronics',
    aliases: ['charger', 'adapter', 'charging cable', 'power adapter', 'type c cable', 'lightning cable', 'powerbank', 'power bank'],
    compatibleTypes: ['charger'],
  },
  storage_drive: {
    category: 'Electronics',
    aliases: ['pendrive', 'pen drive', 'flash drive', 'usb drive', 'thumb drive', 'hard disk', 'hard drive', 'ssd', 'memory card', 'sd card'],
    compatibleTypes: ['storage_drive'],
  },

  // ACCESSORIES & JEWELRY
  ring: {
    category: 'Accessories',
    aliases: ['ring', 'finger ring', 'gold ring', 'silver ring', 'diamond ring', 'wedding ring', 'platinum ring', 'band ring'],
    compatibleTypes: ['ring'],
  },
  bracelet: {
    category: 'Accessories',
    aliases: ['bracelet', 'bangle', 'bangles', 'wristband', 'kada', 'charm bracelet'],
    compatibleTypes: ['bracelet'],
  },
  necklace: {
    category: 'Accessories',
    aliases: ['necklace', 'chain', 'gold chain', 'silver chain', 'pendant', 'locket', 'mangalsutra', 'choker'],
    compatibleTypes: ['necklace'],
  },
  earrings: {
    category: 'Accessories',
    aliases: ['earring', 'earrings', 'stud', 'studs', 'jhumka', 'jhumkas'],
    compatibleTypes: ['earrings'],
  },
  wallet: {
    category: 'Wallets & Purses',
    aliases: ['wallet', 'purse', 'leather wallet', 'billfold', 'money clip', 'card holder', 'cardholder', 'coin purse'],
    compatibleTypes: ['wallet'],
  },
  handbag: {
    category: 'Bags & Backpacks',
    aliases: ['handbag', 'tote bag', 'shoulder bag', 'clutch', 'pouch', 'side bag', 'sling bag', 'ladies bag'],
    compatibleTypes: ['handbag'],
  },
  sunglasses: {
    category: 'Accessories',
    aliases: ['sunglasses', 'sunglass', 'spectacles', 'glasses', 'specs', 'eyewear', 'shades', 'frame'],
    compatibleTypes: ['sunglasses'],
  },
  belt: {
    category: 'Accessories',
    aliases: ['belt', 'leather belt', 'waist belt'],
    compatibleTypes: ['belt'],
  },

  // BAGS
  backpack: {
    category: 'Bags & Backpacks',
    aliases: ['backpack', 'school bag', 'college bag', 'bookbag', 'knapsack', 'rucksack', 'bagpack'],
    compatibleTypes: ['backpack'],
  },
  laptop_bag: {
    category: 'Bags & Backpacks',
    aliases: ['laptop bag', 'laptop sleeve', 'laptop case', 'laptop cover'],
    compatibleTypes: ['laptop_bag', 'backpack'],
  },

  // PERSONAL ITEMS
  water_bottle: {
    category: 'Water Bottles & Flasks',
    aliases: ['water bottle', 'bottle', 'flask', 'thermos', 'sipper', 'tumbler', 'milton bottle', 'hydro flask', 'water flask'],
    compatibleTypes: ['water_bottle'],
  },
  umbrella: {
    category: 'Other Items',
    aliases: ['umbrella', 'parasol', 'rain umbrella'],
    compatibleTypes: ['umbrella'],
  },
  id_card: {
    category: 'ID Cards & Documents',
    aliases: ['id card', 'college id', 'student id', 'identity card', 'hall ticket', 'id badge', 'smart card', 'driving license', 'aadhaar', 'pan card'],
    compatibleTypes: ['id_card'],
  },
  keys: {
    category: 'Keys & Keychains',
    aliases: ['key', 'keys', 'keychain', 'bike key', 'car key', 'room key', 'hostel key', 'lock key', 'key ring'],
    compatibleTypes: ['keys'],
  },

  // BOOKS & STATIONERY
  notebook: {
    category: 'Books & Stationery',
    aliases: ['notebook', 'book', 'textbook', 'journal', 'diary', 'record note', 'record notebook', 'assignment notebook', 'rough note'],
    compatibleTypes: ['notebook'],
  },
  pen: {
    category: 'Books & Stationery',
    aliases: ['pen', 'pencil', 'fountain pen', 'gel pen', 'ballpoint', 'geometry box', 'pencil box', 'pencil pouch'],
    compatibleTypes: ['pen'],
  },
  folder: {
    category: 'Books & Stationery',
    aliases: ['file', 'folder', 'document file', 'certificate file', 'clear bag', 'document folder'],
    compatibleTypes: ['folder'],
  },

  // CLOTHING & APPAREL
  jacket: {
    category: 'Clothing & Apparel',
    aliases: ['jacket', 'hoodie', 'sweater', 'coat', 'blazer', 'cardigan', 'sweatshirt', 'windcheater'],
    compatibleTypes: ['jacket'],
  },
  shirt: {
    category: 'Clothing & Apparel',
    aliases: ['shirt', 't shirt', 'tshirt', 'polo', 'top', 'kurti'],
    compatibleTypes: ['shirt'],
  },
  pants: {
    category: 'Clothing & Apparel',
    aliases: ['pants', 'trousers', 'jeans', 'track pants', 'sweatpants', 'shorts'],
    compatibleTypes: ['pants'],
  },
  footwear: {
    category: 'Clothing & Apparel',
    aliases: ['shoes', 'shoe', 'sandals', 'sandal', 'slippers', 'slipper', 'sneakers', 'crocs', 'boots'],
    compatibleTypes: ['footwear'],
  },

  // SPORTS
  sports_gear: {
    category: 'Sports Equipment',
    aliases: ['badminton racket', 'racket', 'cricket bat', 'cricket ball', 'football', 'volleyball', 'basketball', 'shuttlecock', 'shuttle', 'tennis ball'],
    compatibleTypes: ['sports_gear'],
  },
};

/**
 * Returns list of all known taxonomy type keys
 */
export function getAllTaxonomyTypes() {
  return Object.keys(ITEM_TAXONOMY);
}
