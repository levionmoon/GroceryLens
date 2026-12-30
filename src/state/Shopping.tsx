import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useReducer, useState, type Dispatch, type PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { byId } from '../data/catalogue';
import { cities } from '../data/cities';
import { ThemedText } from '../components/ThemedText';
import { useColors } from '../theme/useColors';
import { initial, reduce, type Action, type Data, type State } from './list';
import { decode, writer } from './storage';

const key = 'grocerylens.shopping';
const persist = writer(value => AsyncStorage.setItem(key, value));
const Shopping = createContext<(State & { dispatch: Dispatch<Action> }) | null>(null);

export function useShopping() {
  const value = useContext(Shopping);
  if (!value) throw new Error('Missing shopping provider');
  return value;
}

export function ShoppingProvider({ children }: PropsWithChildren) {
  const [loaded, setLoaded] = useState<Data>();
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useReducer(n => n + 1, 0);
  const colors = useColors();

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(key).then(raw => {
      if (active) setLoaded(raw === null ? initial : decode(raw, id => byId.has(id), cities));
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [attempt]);

  if (!loaded) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.background }}>
        {failed ? (
          <Pressable accessibilityRole="button" onPress={() => { setFailed(false); retry(); }}>
            <ThemedText>Couldn’t open shopping data. Nothing was overwritten. Tap to retry.</ThemedText>
          </Pressable>
        ) : <ActivityIndicator accessibilityLabel="Loading shopping data" color={colors.primary} />}
      </SafeAreaView>
    );
  }
  return <Session start={loaded}>{children}</Session>;
}

function Session({ start, children }: PropsWithChildren<{ start: Data }>) {
  const [state, dispatch] = useReducer(reduce, { data: start, removed: [] });
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useReducer(n => n + 1, 0);
  const colors = useColors();
  useEffect(() => {
    if (state.data === start) return;
    let current = true;
    persist(state.data).then(
      () => { if (current) setFailed(false); },
      () => { if (current) setFailed(true); },
    );
    return () => { current = false; };
  }, [state.data, start, attempt]);

  return (
    <Shopping.Provider value={{ ...state, dispatch }}>
      {children}
      {failed && (
        <SafeAreaView edges={['bottom']} style={{ backgroundColor: colors.surface }}>
          <Pressable accessibilityRole="button" style={{ padding: 16 }} onPress={retry}>
            <ThemedText accessibilityRole="alert">Changes aren’t saved. Tap to retry.</ThemedText>
          </Pressable>
        </SafeAreaView>
      )}
    </Shopping.Provider>
  );
}
