import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, useColorScheme, View } from 'react-native';
import MapView, { Circle, Marker } from 'react-native-maps';
import { centres } from '../data/cities';
import type { Point } from '../location/geo';
import { radius } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { Action } from './Action';

function region(centre: Point, km: number) {
  const latitudeDelta = 2.9 * km / 111;
  const longitudeDelta = latitudeDelta / Math.max(0.1, Math.cos(centre.latitude * Math.PI / 180));
  return { ...centre, latitudeDelta, longitudeDelta };
}

type Props = { centre?: Point; km: number; move: (point: Point) => void };

export function AreaMap({ centre, km, move }: Props) {
  const colors = useColors();
  const scheme = useColorScheme();
  const map = useRef<MapView>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'slow'>('loading');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (status !== 'loading') return;
    const timer = setTimeout(() => setStatus('slow'), 10000);
    return () => clearTimeout(timer);
  }, [status]);
  useEffect(() => {
    if (status === 'ready' && centre) map.current?.animateToRegion(region(centre, km), 0);
  }, [centre, km, status]);

  return (
    <>
      <View style={[styles.frame, { backgroundColor: colors.tint }]}>
        <MapView
          key={attempt}
          ref={map}
          style={StyleSheet.absoluteFill}
          initialRegion={centre ? region(centre, km) : {
            ...centres['Winnipeg, MB'], latitudeDelta: 46, longitudeDelta: 88,
          }}
          userInterfaceStyle={scheme === 'dark' ? 'dark' : 'light'}
          showsUserLocation={false}
          showsMyLocationButton={false}
          toolbarEnabled={false}
          showsPointsOfInterests={false}
          rotateEnabled={false}
          pitchEnabled={false}
          onMapReady={() => setStatus('ready')}
          onPress={event => move(event.nativeEvent.coordinate)}
          accessibilityLabel="Shopping area map. Choose a city instead using search."
        >
          {centre && (
            <Circle center={centre} radius={km * 1000} strokeWidth={2}
              strokeColor={colors.primary} fillColor={colors.primary + '26'} />
          )}
          {centre && (
            <Marker coordinate={centre} draggable title="Shopping area centre"
              pinColor={colors.primary} onDragEnd={event => move(event.nativeEvent.coordinate)} />
          )}
        </MapView>
        {status === 'loading' && <ActivityIndicator pointerEvents="none" color={colors.primary} accessibilityLabel="Loading map" />}
      </View>
      {status === 'slow' && (
        <Action label="Map slow to load · Retry" onPress={() => {
          setStatus('loading');
          setAttempt(n => n + 1);
        }} />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  frame: { height: 250, justifyContent: 'center', borderRadius: radius.control, overflow: 'hidden' },
});
