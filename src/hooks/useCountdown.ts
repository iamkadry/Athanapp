import {useEffect, useState} from 'react';
import {formatCountdown} from '../utils/timeFormatter';

export function useCountdown(targetDate: Date | null): string {
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    if (!targetDate) {
      setCountdown('');
      return;
    }

    const update = () => setCountdown(formatCountdown(targetDate));
    update();

    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return countdown;
}
