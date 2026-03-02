import {useEffect, useRef, useState} from 'react';
import {magnetometer, SensorTypes, setUpdateIntervalForType} from 'react-native-sensors';
import {getQiblaBearing} from '../utils/qiblaCalculator';
import {useStore} from '../store';

export function useQibla() {
  const coordinates = useStore(s => s.coordinates);
  const [qiblaDegrees, setQiblaDegrees] = useState<number | null>(null);
  const [deviceHeading, setDeviceHeading] = useState<number>(0);
  const subscriptionRef = useRef<any>(null);

  const bearing = coordinates ? getQiblaBearing(coordinates) : null;

  useEffect(() => {
    setUpdateIntervalForType(SensorTypes.magnetometer, 300);

    subscriptionRef.current = magnetometer.subscribe(({x, y}) => {
      // Calculate heading from magnetometer x/y values
      let heading = (Math.atan2(y, x) * 180) / Math.PI;
      if (heading < 0) {
        heading += 360;
      }
      setDeviceHeading(heading);
    });

    return () => {
      subscriptionRef.current?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (bearing !== null) {
      // Shortest-path angle so needle doesn't flip
      const angle = (bearing - deviceHeading + 360) % 360;
      setQiblaDegrees(angle);
    }
  }, [bearing, deviceHeading]);

  return {qiblaDegrees, bearing};
}
