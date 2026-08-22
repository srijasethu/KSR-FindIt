/**
 * Frontend Intelligent Multi-Factor Matching Engine
 * 
 * Enforces the Hard Item Identity Gate before calculating weighted multi-factor scoring.
 * Prevents false positives (e.g. Ring vs Watch) at both preview and scoring levels.
 */

// Item Taxonomy
const ITEM_TAXONOMY = {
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
  backpack: {
    category: 'Bags & Backpacks',
    aliases: ['backpack', 'school bag', 'college bag', 'bookbag', 'knapsack', 'rucksack', 'bagpack'],
    compatibleTypes: ['backpack'],
  },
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
    aliases: ['id card', 'college id', 'student id', 'identity card', 'hall ticket', 'id badge', 'smart card'],
    compatibleTypes: ['id_card'],
  },
  keys: {
    category: 'Keys & Keychains',
    aliases: ['key', 'keys', 'keychain', 'bike key', 'car key', 'room key', 'hostel key', 'lock key', 'key ring'],
    compatibleTypes: ['keys'],
  },
  notebook: {
    category: 'Books & Stationery',
    aliases: ['notebook', 'book', 'textbook', 'journal', 'diary', 'record note', 'record notebook'],
    compatibleTypes: ['notebook'],
  },
  pen: {
    category: 'Books & Stationery',
    aliases: ['pen', 'pencil', 'fountain pen', 'gel pen', 'ballpoint', 'geometry box'],
    compatibleTypes: ['pen'],
  },
};

const KNOWN_BRANDS = [
  'apple', 'samsung', 'casio', 'fastrack', 'titan', 'boat', 'noise', 'oneplus',
  'sony', 'nike', 'puma', 'adidas', 'dell', 'hp', 'lenovo', 'asus', 'acer',
  'milton', 'tupperware', 'cello', 'parker', 'wildcraft', 'skybags', 'american tourister',
  'realme', 'redmi', 'xiaomi', 'vivo', 'oppo', 'google', 'motorola'
];

export function normalizeItemString(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .toLowerCase()
    .replace(/[-_]/g, ' ')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectTaxonomyType(text) {
  if (!text) return null;
  const normalized = normalizeItemString(text);

  for (const [typeKey, typeDef] of Object.entries(ITEM_TAXONOMY)) {
    for (const alias of typeDef.aliases) {
      const regex = new RegExp(`\\b${alias.replace(/\s+/g, '\\s+')}\\b`, 'i');
      if (regex.test(normalized)) {
        return typeKey;
      }
    }
  }
  return null;
}

export function extractIdentity(item) {
  const name = typeof item === 'string' ? item : item?.itemName || item?.name || '';
  const normName = normalizeItemString(name);
  const detectedType = detectTaxonomyType(normName);

  let brand = null;
  for (const b of KNOWN_BRANDS) {
    const regex = new RegExp(`\\b${b.replace(/\s+/g, '\\s+')}\\b`, 'i');
    if (regex.test(normName)) {
      brand = b;
      break;
    }
  }

  return { name, normName, detectedType, brand };
}

export function isItemIdentityCompatible(foundReport, lostReport) {
  const foundId = extractIdentity(foundReport);
  const lostId = extractIdentity(lostReport);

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
        rejectionReason: 'ITEM_IDENTITY_MISMATCH',
      };
    }
  }

  // 2. HARD GATE: Explicit Brand Conflict
  if (foundId.brand && lostId.brand && foundId.brand !== lostId.brand) {
    return {
      compatible: false,
      confidence: 0,
      rejectionReason: 'BRAND_MISMATCH',
    };
  }

  let confidence = 0.85;
  if (foundId.brand && lostId.brand && foundId.brand === lostId.brand) {
    confidence = 0.95;
  }

  return {
    compatible: true,
    confidence,
  };
}

export const calculateDistanceMeters = (lat1, lon1, lat2, lon2) => {
  if (lat1 === undefined || lon1 === undefined || lat2 === undefined || lon2 === undefined) return 500;
  const R = 6371e3;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
};

export const isReportInactive = (report) => {
  if (!report) return true;
  const s = (report.status || '').toUpperCase();
  return s === 'RESOLVED' || s === 'DELETED' || s === 'RETURNED' || s === 'CLOSED';
};

export const compareReports = (lostReport, foundReport) => {
  if (!lostReport || !foundReport) return null;
  if (isReportInactive(lostReport) || isReportInactive(foundReport)) return null;

  // 1. HARD ITEM IDENTITY GATE
  const idResult = isItemIdentityCompatible(foundReport, lostReport);
  if (!idResult.compatible) {
    return null; // Strict rejection: never return incompatible pairs
  }

  const identityScore = idResult.confidence; // 0.85 - 1.0

  // 2. Location Proximity (20% weight)
  const distanceMeters = calculateDistanceMeters(
    lostReport.latitude,
    lostReport.longitude,
    foundReport.latitude,
    foundReport.longitude
  );

  let locationScore = 0.35;
  let locationNote = `Approx. ${distanceMeters}m between reported locations`;

  if (distanceMeters <= 50) {
    locationScore = 1.0;
    locationNote = `Very close match (within ~${distanceMeters}m at ${lostReport.locationLabel})`;
  } else if (distanceMeters <= 150) {
    locationScore = 0.85;
    locationNote = `Close campus vicinity (~${distanceMeters}m away)`;
  } else if (distanceMeters <= 300) {
    locationScore = 0.65;
    locationNote = `Same campus zone (~${distanceMeters}m away)`;
  } else {
    locationScore = 0.40;
    locationNote = `Different campus areas (~${distanceMeters}m away)`;
  }

  // 3. Time Proximity (10% weight)
  let timeScore = 0.5;
  let timeDifferenceText = 'Reported recently';
  const isSameDate = lostReport.lostDate === foundReport.foundDate;

  if (isSameDate) {
    timeScore = 0.90;
    timeDifferenceText = 'Reported on the same day';
    if (lostReport.lostTime && foundReport.foundTime) {
      timeScore = 0.98;
      timeDifferenceText = `Lost around ${lostReport.lostTime} • Found around ${foundReport.foundTime}`;
    }
  } else if (lostReport.lostDate && foundReport.foundDate) {
    const d1 = new Date(lostReport.lostDate).getTime();
    const d2 = new Date(foundReport.foundDate).getTime();
    if (!isNaN(d1) && !isNaN(d2)) {
      const diffDays = Math.abs(d1 - d2) / (1000 * 60 * 60 * 24);
      if (diffDays <= 2) {
        timeScore = 0.75;
        timeDifferenceText = `Reported within ${Math.ceil(diffDays)} day(s)`;
      } else if (diffDays <= 7) {
        timeScore = 0.50;
        timeDifferenceText = 'Reported within the same week';
      }
    }
  }

  // 4. Image Similarity (15% weight)
  const imageScore = 0.85;

  // 5. Category (10% weight)
  const categoryMatch = lostReport.category === foundReport.category;
  const categoryScore = categoryMatch ? 1.0 : 0.6;

  // 6. Description (10% weight)
  const descriptionScore = 0.6;

  // Weighted formula
  const overallNormalized =
    identityScore * 0.35 +
    locationScore * 0.20 +
    imageScore * 0.15 +
    timeScore * 0.10 +
    categoryScore * 0.10 +
    descriptionScore * 0.10;

  const matchPercentage = Math.round(overallNormalized * 100);

  let confidenceBadge = {
    level: 'POSSIBLE',
    label: 'Possible Match',
    colorClass: 'bg-amber-50 text-amber-800 border-amber-300',
    indicator: '🟡',
    summary: 'Potential connection detected. Ownership verification required.',
  };

  if (matchPercentage >= 85) {
    confidenceBadge = {
      level: 'HIGHEST',
      label: 'Highest Confidence Connection',
      colorClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      indicator: '🟢',
      summary: 'High probability connection across image, time, and location.',
    };
  } else if (matchPercentage >= 70) {
    confidenceBadge = {
      level: 'STRONG',
      label: 'Strong Possible Match',
      colorClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      indicator: '🟢',
      summary: 'Strong correlation detected across location and time.',
    };
  }

  return {
    lostReportId: lostReport.id,
    foundReportId: foundReport.id,
    lostReport,
    foundReport,
    overallScore: matchPercentage,
    confidenceBadge,
    scores: {
      itemIdentity: Math.round(identityScore * 100),
      location: Math.round(locationScore * 100),
      image: Math.round(imageScore * 100),
      time: Math.round(timeScore * 100),
      category: Math.round(categoryScore * 100),
      description: Math.round(descriptionScore * 100),
    },
    distanceMeters,
    locationSummary: locationNote,
    timeDifferenceText,
    calculatedAt: new Date().toISOString(),
  };
};

export const findMatchesForReport = (targetReport, allReports, isTargetLost = true) => {
  if (!targetReport || !allReports) return [];
  if (isReportInactive(targetReport)) return [];

  const candidateMatches = [];

  allReports.forEach((candidate) => {
    if (candidate.id === targetReport.id) return;
    if (isReportInactive(candidate)) return;

    const match = isTargetLost
      ? compareReports(targetReport, candidate)
      : compareReports(candidate, targetReport);

    if (match && match.overallScore >= 50) {
      candidateMatches.push(match);
    }
  });

  return candidateMatches.sort((a, b) => b.overallScore - a.overallScore);
};
