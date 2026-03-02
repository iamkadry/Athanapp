import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {
  Coordinates,
  PrayerTime,
  UserSettings,
  CalculationMethodKey,
  MadhabKey,
  PrayerName,
} from '../types';

const DEFAULT_SETTINGS: UserSettings = {
  calculationMethod: 'MuslimWorldLeague' as CalculationMethodKey,
  madhab: 'Shafi' as MadhabKey,
  notificationsEnabled: {
    Fajr: true,
    Dhuhr: true,
    Asr: true,
    Maghrib: true,
    Isha: true,
  } as Record<PrayerName, boolean>,
  audioEnabled: true,
  timeFormat: '12h',
};

interface AppStore {
  // Location
  coordinates: Coordinates | null;
  locationError: string | null;
  setCoordinates: (coords: Coordinates) => void;
  setLocationError: (error: string) => void;

  // Prayer times
  prayerTimes: PrayerTime[];
  setPrayerTimes: (times: PrayerTime[]) => void;

  // Settings (persisted)
  settings: UserSettings;
  updateSettings: (patch: Partial<UserSettings>) => void;
  togglePrayerNotification: (prayer: PrayerName) => void;
}

export const useStore = create<AppStore>()(
  persist(
    set => ({
      // Location
      coordinates: null,
      locationError: null,
      setCoordinates: (coords: Coordinates) =>
        set({coordinates: coords, locationError: null}),
      setLocationError: (error: string) => set({locationError: error}),

      // Prayer times
      prayerTimes: [],
      setPrayerTimes: (times: PrayerTime[]) => set({prayerTimes: times}),

      // Settings
      settings: DEFAULT_SETTINGS,
      updateSettings: (patch: Partial<UserSettings>) =>
        set(state => ({settings: {...state.settings, ...patch}})),
      togglePrayerNotification: (prayer: PrayerName) =>
        set(state => ({
          settings: {
            ...state.settings,
            notificationsEnabled: {
              ...state.settings.notificationsEnabled,
              [prayer]: !state.settings.notificationsEnabled[prayer],
            },
          },
        })),
    }),
    {
      name: 'athan-app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist settings; location and prayer times are always re-fetched
      partialize: state => ({settings: state.settings}),
    },
  ),
);
