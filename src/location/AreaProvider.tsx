import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { AppState } from 'react-native';
import { centres } from '../data/cities';
import { useShopping } from '../state/Shopping';
import { useDirectory } from './useDirectory';
import { detect } from './device';
import { preference, shouldRefresh, type Failure, type Selection } from './preferences';

type AreaState = ReturnType<typeof useDirectory> & {
  selected?: Selection;
  automatic: boolean;
  radius: number;
  failure?: Failure;
  refreshing: boolean;
  apply: (selection: Selection, radius: number) => void;
};

const Area = createContext<AreaState | null>(null);

export function useArea() {
  const area = useContext(Area);
  if (!area) throw new Error('Missing area provider');
  return area;
}

export function AreaProvider({ children }: PropsWithChildren) {
  const { data: { area, city }, dispatch } = useShopping();
  const [fix, setFix] = useState<Selection>();
  const [failure, setFailure] = useState<Failure>();
  const [refreshing, setRefreshing] = useState(false);
  const last = useRef<number | null>(null);
  const automatic = area?.mode === 'automatic';

  useEffect(() => {
    if (!automatic) return;
    let active = true;
    let previous = AppState.currentState;
    function refresh() {
      if (AppState.currentState !== 'active' || !shouldRefresh(area, last.current, Date.now())) return;
      last.current = Date.now();
      setRefreshing(true);
      detect(false).then(result => {
        if (!active) return;
        setRefreshing(false);
        setFailure(typeof result === 'string' ? result : undefined);
        setFix(typeof result === 'string' ? undefined : result);
      });
    }
    const subscription = AppState.addEventListener('change', next => {
      const returning = previous !== 'active' && next === 'active';
      previous = next;
      if (returning) refresh();
    });
    refresh();
    return () => {
      active = false;
      subscription.remove();
    };
  }, [area, automatic]);

  function apply(selection: Selection, radius: number) {
    const auto = selection.mode === 'automatic';
    last.current = auto ? Date.now() : null;
    setFix(auto ? selection : undefined);
    setFailure(undefined);
    setRefreshing(false);
    dispatch({ type: 'area', area: preference(selection, radius) });
  }

  let selected = fix;
  if (area?.mode === 'manual') {
    selected = { mode: 'manual', label: area.city, centre: area.centre };
  } else if (!area && city) {
    selected = { mode: 'manual', label: city, centre: centres[city] };
  }
  const radius = area?.radius ?? 10;
  const results = useDirectory(selected?.centre, radius);
  return (
    <Area.Provider value={{ ...results, selected, automatic, radius, failure, refreshing, apply }}>
      {children}
    </Area.Provider>
  );
}
