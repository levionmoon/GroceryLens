import { useColorScheme } from 'react-native';
import { palettes } from './tokens';

export function useColors() {
  return useColorScheme() === 'dark' ? palettes.dark : palettes.light;
}
