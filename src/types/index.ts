export interface Coordinates {
  latitude: number;
  longitude: number;
}

export type PrayerName = 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';

export interface PrayerTime {
  name: PrayerName;
  time: Date;
}

export type CalculationMethodKey =
  | 'MuslimWorldLeague'
  | 'NorthAmerica'
  | 'Egyptian'
  | 'UmmAlQura'
  | 'Dubai'
  | 'MoonsightingCommittee'
  | 'Kuwait'
  | 'Qatar'
  | 'Singapore'
  | 'Turkey'
  | 'Tehran'
  | 'Karachi';

export type MadhabKey = 'Shafi' | 'Hanafi';

export interface UserSettings {
  calculationMethod: CalculationMethodKey;
  madhab: MadhabKey;
  notificationsEnabled: Record<PrayerName, boolean>;
  audioEnabled: boolean;
  timeFormat: '12h' | '24h';
}

export interface HijriDate {
  year: number;
  month: number;
  day: number;
  monthName: string;
}
