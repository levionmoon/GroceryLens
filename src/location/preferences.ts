import type { Point } from './geo';

export type Selection = {
  mode: 'automatic' | 'manual';
  centre: Point;
  label: string;
};
export type Preference = { radius: number } & (
  { mode: 'automatic' } | { mode: 'manual'; centre: Point; city: string }
);

export function preference(selection: Selection, radius: number): Preference {
  if (selection.mode === 'automatic') return { mode: 'automatic', radius };

  return {
    mode: 'manual', radius, city: selection.label,
    centre: selection.centre,
  };
}

export function shouldRefresh(area: Preference | undefined, last: number | null, now: number) {
  return area?.mode === 'automatic' && (last === null || now - last >= 5 * 60_000 || now < last);
}

export type Failure = 'disabled' | 'denied' | 'restricted' | 'timeout' | 'unavailable';
export const messages: Record<Failure, string> = {
  disabled: 'Location services are off. Turn them on or choose a city.',
  denied: 'Location access was denied. Try again or choose a city.',
  restricted: 'Location access is blocked. Check device settings or choose a city.',
  timeout: 'Location took too long. Try again or choose a city.',
  unavailable: 'Couldn’t find your position. Try again or choose a city.',
};

type Permission = { granted: boolean; canAskAgain: boolean };
type LocationSource = {
  enabled: () => Promise<boolean>;
  permission: () => Promise<Permission>;
  request: () => Promise<Permission>;
  position: () => Promise<Point>;
  city: (point: Point) => Promise<string | undefined>;
};

async function within<T>(task: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([task, new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('timeout')), ms);
    })]);
  } finally {
    clearTimeout(timer);
  }
}

export async function locate(source: LocationSource, prompt: boolean, timeout = 12000):
Promise<Selection | Failure> {
  try {
    if (!await within(source.enabled(), timeout)) return 'disabled';
    let status = await within(source.permission(), timeout);
    if (!status.granted && prompt && status.canAskAgain) status = await source.request();
    if (!status.granted) return status.canAskAgain ? 'denied' : 'restricted';
    const point = await within(source.position(), timeout);
    // Only use a rounded point for the preview and city lookup.
    const centre = { latitude: +point.latitude.toFixed(3), longitude: +point.longitude.toFixed(3) };
    const label = await within(source.city(centre), 4000).catch(() => undefined);
    return { mode: 'automatic', centre, label: label || 'Approximate location' };
  } catch (error) {
    return error instanceof Error && error.message === 'timeout' ? 'timeout' : 'unavailable';
  }
}

// Round a pin once on placement. Editing the radius must not shift a saved centre.
export function mapSelection({ latitude, longitude }: Point): Selection {
  return { mode: 'manual', label: 'Map centre',
    centre: { latitude: +latitude.toFixed(3), longitude: +longitude.toFixed(3) } };
}

export function finishPreview(apply: boolean, selection: Selection | undefined, radius: number,
  commit: (selection: Selection, radius: number) => void) {
  if (apply && selection) commit(selection, radius);
}
