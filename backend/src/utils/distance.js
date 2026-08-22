/**
 * Haversine formula to compute distance in meters between two GPS coordinates
 */
export const calculateDistanceMeters = (lat1, lon1, lat2, lon2) => {
  if (
    lat1 === undefined ||
    lon1 === undefined ||
    lat2 === undefined ||
    lon2 === undefined ||
    isNaN(lat1) ||
    isNaN(lon1) ||
    isNaN(lat2) ||
    isNaN(lon2)
  ) {
    return 500; // default fallback distance
  }

  const R = 6371e3; // Earth radius in meters
  const φ1 = (Number(lat1) * Math.PI) / 180;
  const φ2 = (Number(lat2) * Math.PI) / 180;
  const Δφ = ((Number(lat2) - Number(lat1)) * Math.PI) / 180;
  const Δλ = ((Number(lon2) - Number(lon1)) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
};

/**
 * Maps physical distance in meters to a normalized 0.0 - 1.0 score for campus scale
 */
export const getLocationScore = (distanceMeters) => {
  if (distanceMeters <= 50) return 1.0;
  if (distanceMeters <= 150) return 0.85;
  if (distanceMeters <= 350) return 0.65;
  if (distanceMeters <= 700) return 0.45;
  if (distanceMeters <= 1500) return 0.25;
  return 0.15;
};
