import {
  PrayerTimes,
  Coordinates,
  CalculationMethod,
  Madhab,
  Prayer,
} from 'adhan';
import type {
  Coordinates as AppCoordinates,
  PrayerTime,
  CalculationMethodKey,
  MadhabKey,
} from '../types';

const METHOD_MAP: Record<CalculationMethodKey, () => any> = {
  MuslimWorldLeague: CalculationMethod.MuslimWorldLeague,
  NorthAmerica: CalculationMethod.NorthAmerica,
  Egyptian: CalculationMethod.Egyptian,
  UmmAlQura: CalculationMethod.UmmAlQura,
  Dubai: CalculationMethod.Dubai,
  MoonsightingCommittee: CalculationMethod.MoonsightingCommittee,
  Kuwait: CalculationMethod.Kuwait,
  Qatar: CalculationMethod.Qatar,
  Singapore: CalculationMethod.Singapore,
  Turkey: CalculationMethod.Turkey,
  Tehran: CalculationMethod.Tehran,
  Karachi: CalculationMethod.Karachi,
};

export function calculatePrayerTimes(
  coords: AppCoordinates,
  date: Date,
  method: CalculationMethodKey,
  madhab: MadhabKey,
): PrayerTime[] {
  const coordinates = new Coordinates(coords.latitude, coords.longitude);
  const params = METHOD_MAP[method]();
  params.madhab = madhab === 'Hanafi' ? Madhab.Hanafi : Madhab.Shafi;

  const times = new PrayerTimes(coordinates, date, params);

  return [
    {name: 'Fajr', time: times.fajr},
    {name: 'Dhuhr', time: times.dhuhr},
    {name: 'Asr', time: times.asr},
    {name: 'Maghrib', time: times.maghrib},
    {name: 'Isha', time: times.isha},
  ];
}

export function getNextPrayer(prayerTimes: PrayerTime[]): PrayerTime | null {
  const now = new Date();
  return prayerTimes.find(p => p.time > now) ?? null;
}

export function getCurrentPrayer(prayerTimes: PrayerTime[]): PrayerTime | null {
  const now = new Date();
  let current: PrayerTime | null = null;
  for (const prayer of prayerTimes) {
    if (prayer.time <= now) {
      current = prayer;
    }
  }
  return current;
}
