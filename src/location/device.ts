import * as Location from 'expo-location';
import { AppState } from 'react-native';
import { locate } from './preferences';

let pending: ReturnType<typeof locate> | undefined;

// Share in-flight lookups across rapid taps and foreground transitions.
export function detect(prompt: boolean) {
  if (pending) return pending;
  pending = locate({
    enabled: Location.hasServicesEnabledAsync,
    permission: Location.getForegroundPermissionsAsync,
    request: Location.requestForegroundPermissionsAsync,
    async position() {
      if (AppState.currentState === 'background') throw new Error('Inactive');
      const fix = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced, mayShowUserSettingsDialog: false,
      });
      return fix.coords;
    },
    async city(point) {
      if (AppState.currentState !== 'active') return;
      const [place] = await Location.reverseGeocodeAsync(point);
      if (place?.isoCountryCode !== 'CA' || !place.city) return;
      return [place.city, place.region].filter(Boolean).join(', ');
    },
  }, prompt).finally(() => { pending = undefined; });
  return pending;
}
