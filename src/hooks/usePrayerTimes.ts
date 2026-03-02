import {useEffect} from 'react';
import {calculatePrayerTimes} from '../api/prayerTimes';
import {useStore} from '../store';

export function usePrayerTimes() {
  const coordinates = useStore(s => s.coordinates);
  const settings = useStore(s => s.settings);
  const setPrayerTimes = useStore(s => s.setPrayerTimes);

  useEffect(() => {
    if (!coordinates) {
      return;
    }
    const times = calculatePrayerTimes(
      coordinates,
      new Date(),
      settings.calculationMethod,
      settings.madhab,
    );
    setPrayerTimes(times);
  }, [coordinates, settings.calculationMethod, settings.madhab, setPrayerTimes]);
}
