import {toHijri} from 'hijri-converter';
import type {HijriDate} from '../types';

const HIJRI_MONTH_NAMES = [
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  "Dhu al-Qi'dah",
  'Dhu al-Hijjah',
];

export function gregorianToHijri(date: Date): HijriDate {
  const {hy, hm, hd} = toHijri(
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate(),
  );
  return {
    year: hy,
    month: hm,
    day: hd,
    monthName: HIJRI_MONTH_NAMES[hm - 1] ?? '',
  };
}

export function formatHijriDate(hijri: HijriDate): string {
  return `${hijri.day} ${hijri.monthName} ${hijri.year} AH`;
}
