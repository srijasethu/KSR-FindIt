/**
 * Location Proximity Matcher
 * 
 * Computes geographic distance (in meters) and proximity confidence score
 * between lost and found locations using the Haversine formula.
 */

/**
 * Calculates distance in meters between two lat/lng coordinates
 */
export function calculateDistanceMeters(lat1, lon1, lat2, lon2) {
  if (
    lat1 === undefined || lat1 === null ||
    lon1 === undefined || lon1 === null ||
    lat2 === undefined || lat2 === null ||
    lon2 === undefined || lon2 === null
  ) {
    return 500; // neutral fallback
  }

  const R = 6371e3; // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

/**
 * Computes location score and summary based on distance in meters.
 * 
 * @param {number} distanceMeters 
 * @param {string} locationLabel 
 * @returns {{ score: number, summary: string }}
 */
export function scoreLocationProximity(distanceMeters, locationLabel = '') {
  let score = 0.15;
  let summary = `Different campus areas (~${distanceMeters}m apart)`;

  if (distanceMeters <= 50) {
    score = 1.0;
    summary = locationLabel ? `Very close match (within ~${distanceMeters}m near ${locationLabel})` : `Very close match (~${distanceMeters}m)`;
  } else if (distanceMeters <= 150) {
    score = 0.85;
    summary = `Close campus vicinity (~${distanceMeters}m away)`;
  } else if (distanceMeters <= 300) {
    score = 0.65;
    summary = `Same campus zone (~${distanceMeters}m away)`;
  } else if (distanceMeters <= 500) {
    score = 0.40;
    summary = `Nearby campus area (~${distanceMeters}m away)`;
  }

  return { score, summary };
}
