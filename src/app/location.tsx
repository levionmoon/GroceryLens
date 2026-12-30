import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Alert, Keyboard, Linking, Pressable, StyleSheet, View } from 'react-native';
import { Action } from '../components/Action';
import { AreaMap } from '../components/AreaMap';
import { PrimaryButton } from '../components/PrimaryButton';
import { ProductSearch } from '../components/ProductSearch';
import { Screen } from '../components/Screen';
import { ThemedText } from '../components/ThemedText';
import { normalize } from '../data/catalogue';
import { centres, cities } from '../data/cities';
import { useArea } from '../location/AreaProvider';
import { detect } from '../location/device';
import { StoreList } from '../components/StoreList';
import { useDirectory } from '../location/useDirectory';
import { finishPreview, mapSelection, messages, type Failure, type Selection } from '../location/preferences';
import { radii } from '../state/storage';
import { radius, space, touch } from '../theme/tokens';
import { useColors } from '../theme/useColors';

export default function LocationScreen() {
  const colors = useColors();
  const area = useArea();
  const [preview, setPreview] = useState<Selection>();
  const draft = preview ?? area.selected;
  const [km, setKm] = useState(area.radius);
  const results = useDirectory(draft?.centre, km);
  const nextRadius = radii.find(value => value > km);
  const [query, setQuery] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setFailure] = useState<Failure>();
  const failure = error ?? (!preview && !busy ? area.failure : undefined);
  const request = useRef(0);
  const leaving = useRef(false);
  const term = normalize(query);
  const matches = term ? cities.filter(city => normalize(city).replace(',', '').includes(term.replace(',', ''))) : [];

  function previewNanaimo() {
    choose({ mode: 'manual', centre: centres['Nanaimo, BC'], label: 'Nanaimo, BC' });
  }

  function choose(selection: Selection) {
    request.current++;
    Keyboard.dismiss();
    setBusy(false);
    setFailure(undefined);
    setPreview(selection);
    setQuery('');
  }

  async function current() {
    Keyboard.dismiss();
    const id = ++request.current;
    setBusy(true);
    setFailure(undefined);
    const result = await detect(true);
    if (request.current !== id) return;
    setBusy(false);
    if (typeof result === 'string') setFailure(result);
    else choose(result);
  }

  function finish(apply: boolean) {
    if (leaving.current) return;
    leaving.current = true;
    request.current++;
    finishPreview(apply, draft, km, area.apply);
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  return (
    <Screen detail footer={
      <View style={{ paddingHorizontal: space.lg, paddingTop: space.sm }}>
        <PrimaryButton
          label="Apply location"
          disabled={!draft || busy || !!failure || !!term}
          onPress={() => finish(true)}
        />
        <Action label="Cancel" onPress={() => finish(false)} />
      </View>
    }>
      <View style={styles.content}>
        <ProductSearch label="Search Canadian cities" value={query} onChange={setQuery} />
        {term && (
          <View style={[styles.results, { backgroundColor: colors.tint }]}>
            {matches.length === 0 && <ThemedText>No matching city. Try another name or tap the map.</ThemedText>}
            {matches.map(city => (
              <Action key={city} label={city} icon="map-marker-outline"
                onPress={() => choose({ mode: 'manual', centre: centres[city], label: city })} />
            ))}
          </View>
        )}
        <Action
          label={busy ? 'Locating…' : failure ? 'Retry current location' : 'Use current location'}
          icon="crosshairs-gps" disabled={busy} onPress={current}
        />
        {failure && (
          <View>
            <ThemedText accessibilityRole="alert">{messages[failure]}</ThemedText>
            {(failure === 'restricted' || failure === 'disabled') && (
              <Action label="Open app settings" onPress={() => {
                Linking.openSettings().catch(() => setFailure('unavailable'));
              }} />
            )}
          </View>
        )}
        {!draft && !term && <Action label="Preview Nanaimo" onPress={previewNanaimo} />}
        <AreaMap centre={draft?.centre} km={km}
          matches={results.matches} move={point => choose(mapSelection(point))}
          recenter={current} busy={busy} error={failure && messages[failure]} />
        <View style={styles.summary}>
          <ThemedText variant="heading" accessibilityLiveRegion="polite">
            {draft?.label ?? 'Choose a shopping area'}
          </ThemedText>
          <ThemedText tone="secondary" variant="detail">
            {draft?.mode === 'automatic'
              ? 'Automatic · Approximate position updates when you return. Tap the map to switch to manual.'
              : 'Search for a city or tap the map to set a fixed centre. Drag the pin to adjust.'}
          </ThemedText>
        </View>
        <ThemedText variant="button">Shopping radius</ThemedText>
        <View style={styles.options}>
          {radii.map(value => (
            <Pressable key={value} accessibilityRole="radio" accessibilityState={{ checked: km === value }}
              accessibilityLabel={value + ' kilometres'}
              onPress={() => setKm(value)}
              style={({ pressed }) => [styles.option, {
                backgroundColor: km === value ? colors.primary : colors.tint,
                opacity: pressed ? 0.75 : 1,
              }]}>
              <ThemedText variant="button" tone={km === value ? 'onPrimary' : 'primary'}>{value} km</ThemedText>
            </Pressable>
          ))}
        </View>
        <ThemedText tone="secondary" variant="detail">
          Straight-line radius, not driving distance. Sample prices don’t change by location.
        </ThemedText>
        {draft && (
          <>
            <ThemedText variant="heading" accessibilityLiveRegion="polite">
              {results.matches.length} {results.matches.length === 1 ? 'store' : 'stores'} within {km} km
            </ThemedText>
            {!results.matches.length && (
              <>
                <ThemedText variant="detail">
                  {results.supported ? 'No listed stores inside this radius.' : 'Coverage is limited to Nanaimo, BC.'}
                </ThemedText>
                {nextRadius && <Action label={'Expand to ' + nextRadius + ' km'} onPress={() => setKm(nextRadius)} />}
                {!results.supported && <Action label="Preview Nanaimo" onPress={previewNanaimo} />}
              </>
            )}
            <StoreList matches={results.matches} />
          </>
        )}
        <ThemedText variant="caption" tone="primary" accessibilityRole="link"
          onPress={() => Linking.openURL('https://www.nanaimo.ca/your-government/maps-data/open-data-catalogue/open-data-catalogue-licence')
            .catch(() => Alert.alert('Unable to open the Nanaimo licence'))}>
          Contains information licenced under the Open Government Licence – Nanaimo.
        </ThemedText>
        <ThemedText variant="caption" tone="secondary">City centres © GeoNames · CC BY 4.0</ThemedText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.sm },
  results: { borderRadius: radius.control, padding: space.sm },
  summary: { marginVertical: space.sm, gap: space.xs },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  option: {
    flexGrow: 1, flexBasis: '30%', alignItems: 'center', justifyContent: 'center',
    minHeight: touch.minimum, borderRadius: radius.control, paddingVertical: space.sm,
  },
});
