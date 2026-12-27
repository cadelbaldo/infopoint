export type TravelMode = 'walk' | 'drive';

export interface Travel {
  mode: TravelMode;
  minutes: number;
  distanceKm: number;
}

/** Distances under 1 km are shown in metres; otherwise km with 1 decimal. */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m`;
  }
  return `${distanceKm.toFixed(1)} km`;
}

export function formatTravel(travel: Travel): string {
  const icon = travel.mode === 'walk' ? '🚶' : '🚗';
  const verb = travel.mode === 'walk' ? 'walk' : 'drive';
  return `${icon} ${travel.minutes} min ${verb} · ${formatDistance(travel.distanceKm)}`;
}
