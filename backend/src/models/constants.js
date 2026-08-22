export const USER_ROLES = {
  USER: 'USER',
  ADMIN: 'ADMIN',
};

export const REPORT_STATUS = {
  ACTIVE: 'ACTIVE',
  POSSIBLE_MATCH: 'POSSIBLE_MATCH',
  VERIFICATION: 'VERIFICATION',
  RESOLVED: 'RESOLVED',
  DELETED: 'DELETED',
};

export const RESOLUTION_TYPES = {
  OWNER_FOUND: 'OWNER_FOUND',
  HANDED_OVER: 'HANDED_OVER',
  ADMIN_RESOLVED: 'ADMIN_RESOLVED',
};

export const MATCH_STATUS = {
  PENDING: 'PENDING',
  SELECTED: 'SELECTED',
  VERIFIED: 'VERIFIED',
  REJECTED: 'REJECTED',
  COMPLETED: 'COMPLETED',
  DISPUTED: 'DISPUTED',
};

export const VERIFICATION_STATUS = {
  PENDING: 'PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  WEAK: 'WEAK',
  STRONG: 'STRONG',
  VERIFIED: 'VERIFIED',
  REJECTED: 'REJECTED',
  DISPUTED: 'DISPUTED',
};

export const HANDOVER_STATUS = {
  PENDING: 'PENDING',
  SCHEDULED: 'SCHEDULED',
  HANDED_OVER: 'HANDED_OVER',
  OWNER_CONFIRMED: 'OWNER_CONFIRMED',
  COMPLETED: 'COMPLETED',
};

export const ITEM_CATEGORIES = [
  'Electronics',
  'ID Cards & Documents',
  'Wallets & Purses',
  'Keys & Keychains',
  'Bags & Backpacks',
  'Books & Stationery',
  'Clothing & Apparel',
  'Accessories & Jewelry',
  'Water Bottles & Flasks',
  'Sports Equipment',
  'Other Items',
];

export const CAMPUS_LANDMARKS = [
  { id: 'canteen', name: 'College Canteen', zone: 'South Zone', lat: 11.3562, lng: 77.8284 },
  { id: 'library', name: 'Central Library', zone: 'Central Zone', lat: 11.3571, lng: 77.8291 },
  { id: 'main_gate', name: 'Main Campus Security Gate', zone: 'North Zone', lat: 11.3585, lng: 77.8279 },
  { id: 'auditorium', name: 'KSR Kalaiarangam (Auditorium)', zone: 'West Zone', lat: 11.3558, lng: 77.8268 },
  { id: 'dept_mech', name: 'Mechanical Engineering Block', zone: 'East Zone', lat: 11.3565, lng: 77.8302 },
  { id: 'dept_cse', name: 'Computer Science Block (CSE/IT)', zone: 'North-East Zone', lat: 11.3578, lng: 77.8298 },
  { id: 'dept_ece', name: 'ECE & EEE Department Block', zone: 'East Zone', lat: 11.3569, lng: 77.8305 },
  { id: 'hostel_men', name: 'Boys Hostel Complex (A & B)', zone: 'North Zone', lat: 11.3592, lng: 77.8288 },
  { id: 'hostel_women', name: 'Girls Hostel Complex', zone: 'South-East Zone', lat: 11.3548, lng: 77.8312 },
  { id: 'sports_ground', name: 'Main Sports Complex & Ground', zone: 'West Zone', lat: 11.3552, lng: 77.8255 },
  { id: 'parking_main', name: 'Main Student Two-Wheeler Parking', zone: 'North Zone', lat: 11.3582, lng: 77.8272 },
  { id: 'admin_block', name: 'Administrative Office Block', zone: 'Central Zone', lat: 11.3574, lng: 77.8286 },
];
