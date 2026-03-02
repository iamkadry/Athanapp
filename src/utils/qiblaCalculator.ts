import type {Coordinates} from '../types';

const MECCA: Coordinates = {latitude: 21.3891, longitude: 39.8579};

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

/**
 * Returns the great-circle bearing (in degrees, 0–360) from the user's
 * coordinates to Mecca.
 */
export function getQiblaBearing(userCoords: Coordinates): number {
  const lat1 = toRad(userCoords.latitude);
  const lat2 = toRad(MECCA.latitude);
  const dLon = toRad(MECCA.longitude - userCoords.longitude);

  const y = Math.sin(dLon) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);

  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}
