import {useEffect} from 'react';
import Geolocation from '@react-native-community/geolocation';
import {useStore} from '../store';

export function useLocation() {
  const setCoordinates = useStore(s => s.setCoordinates);
  const setLocationError = useStore(s => s.setLocationError);

  useEffect(() => {
    Geolocation.getCurrentPosition(
      position => {
        setCoordinates({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      error => {
        setLocationError(error.message ?? 'Location unavailable');
      },
      {enableHighAccuracy: false, timeout: 15000, maximumAge: 60000},
    );
  }, [setCoordinates, setLocationError]);
}
