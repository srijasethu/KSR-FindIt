import { calculateDistanceMeters, getLocationScore } from '../utils/distance.js';

export class LocationService {
  calculateDistance(lat1, lon1, lat2, lon2) {
    return calculateDistanceMeters(lat1, lon1, lat2, lon2);
  }

  scoreDistance(distanceMeters) {
    return getLocationScore(distanceMeters);
  }

  getProximitySummary(distanceMeters, locationLabel) {
    if (distanceMeters <= 50) {
      return `Very close match (within ~${distanceMeters}m at ${locationLabel || 'same spot'})`;
    }
    if (distanceMeters <= 150) {
      return `Close campus vicinity (~${distanceMeters}m away)`;
    }
    if (distanceMeters <= 350) {
      return `Same campus zone (~${distanceMeters}m away)`;
    }
    return `Different campus areas (~${distanceMeters}m away)`;
  }
}

export const locationService = new LocationService();
