import { memo, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Modal, ScrollView, StyleSheet, useColorScheme, View } from 'react-native';
import MapView, { Circle, Marker } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { centres } from '../data/cities';
import type { Match, Point } from '../location/geo';
import { radius, space } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { Action } from './Action';
import { RetailerBadge } from './RetailerBadge';
import { StoreDetails } from './StoreList';
import { ThemedText } from './ThemedText';

function region(centre: Point, km: number) {
  const latitudeDelta = 2.9 * km / 111;
  const longitudeDelta = latitudeDelta / Math.max(0.1, Math.cos(centre.latitude * Math.PI / 180));
  return { ...centre, latitudeDelta, longitudeDelta };
}

type Props = {
  centre?: Point;
  km: number;
  matches: Match[];
  move: (point: Point) => void;
  recenter: () => void;
  busy: boolean;
  error?: string;
};

const Branch = memo(function Branch({ match, select }: { match: Match; select: (id: string) => void }) {
  const { store } = match;
  return (
    <Marker coordinate={{ latitude: store.latitude, longitude: store.longitude }}
      identifier={store.id} accessibilityLabel={store.name + ', ' + store.streetAddress}
      tracksViewChanges={false} stopPropagation
      onPress={event => { event.stopPropagation(); select(store.id); }}>
      <RetailerBadge retailer={store.retailerId} />
    </Marker>
  );
});

function Canvas({ centre, km, matches, move, full, select }: Props & {
  full: boolean; select: (id: string) => void;
}) {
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
      <View style={[full ? { flex: 1 } : styles.frame, { backgroundColor: colors.tint, justifyContent: 'center' }]}>
        <MapView
          key={attempt}
          ref={map}
          style={StyleSheet.absoluteFill}
          initialRegion={region(centre ?? centres['Nanaimo, BC'], km)}
          userInterfaceStyle={scheme === 'dark' ? 'dark' : 'light'}
          showsUserLocation={false}
          showsMyLocationButton={false}
          toolbarEnabled={false}
          moveOnMarkerPress={false}
          showsPointsOfInterests={false}
          rotateEnabled={false}
          pitchEnabled={false}
          onMapReady={() => setStatus('ready')}
          onPress={event => {
            if (event.nativeEvent.action !== 'marker-press') move(event.nativeEvent.coordinate);
          }}
          accessibilityLabel="Shopping area map. Search for a city or browse the branch list below."
        >
          {centre && (
            <Circle center={centre} radius={km * 1000} strokeWidth={2}
              strokeColor={colors.primary} fillColor={colors.primary + '26'} />
          )}
          {matches.map(match => <Branch key={match.store.id} match={match} select={select} />)}
          {centre && (
            <Marker coordinate={centre} draggable title="Shopping area centre" stopPropagation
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

export function AreaMap(props: Props) {
  const colors = useColors();
  const [full, setFull] = useState(false);
  const [id, select] = useState('');
  const selected = props.matches.find(match => match.store.id === id);
  const canvas = <Canvas {...props} full={full} select={select} />;
  const details = selected && (
    <View style={[styles.panel, { backgroundColor: colors.tint }]}>
      <StoreDetails match={selected} />
      <Action label="Close store" onPress={() => select('')} />
    </View>
  );
  if (full) {
    return (
      <Modal visible onRequestClose={() => setFull(false)}>
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
          <View style={styles.toolbar}>
            <Action label="Close map" icon="fullscreen-exit" onPress={() => setFull(false)} />
            <Action label="Recenter on current location" iconOnly icon="crosshairs-gps"
              disabled={props.busy} onPress={props.recenter} />
          </View>
          {canvas}
          {(details || props.error || props.busy) && (
            <ScrollView style={{ maxHeight: '48%' }}>
              {props.busy && <ActivityIndicator color={colors.primary} />}
              {props.error && <ThemedText accessibilityRole="alert">{props.error}</ThemedText>}
              {details}
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>
    );
  }
  return (
    <>
      {canvas}
      <Action label="Full-screen map" icon="fullscreen" onPress={() => setFull(true)} />
      {details}
    </>
  );
}

const styles = StyleSheet.create({
  frame: { height: 250, borderRadius: radius.control, overflow: 'hidden' },
  panel: { padding: space.md, borderRadius: radius.control },
  toolbar: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap' },
});
