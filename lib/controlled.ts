import { signal, untracked, type Signal } from "nsh";

/**
 * Controlled/uncontrolled state in be-ui's web style: when the caller passes
 * the value prop it owns the state (the component only reports changes);
 * otherwise the component keeps its own signal from the default prop.
 *
 * `get` reads the prop where it is used in JSX (so it follows a signal the
 * caller passes as `liked={liked()}`); `set` reports through onChange and
 * writes the internal signal only when uncontrolled.
 */
export function controlled<T>(
  value: () => T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void,
): { get: () => T; set: (next: T) => void; internal: Signal<T> } {
  const internal = signal(defaultValue);
  return {
    get: () => value() ?? internal(),
    set: (next) => {
      onChange?.(next);
      if (untracked(() => value()) === undefined) internal.set(next);
    },
    internal,
  };
}

/** Array-valued controlled state (sortables, multi-picks). */
export function controlledArray<T>(
  value: () => T[] | undefined,
  defaultValue: T[],
  onChange?: (next: T[]) => void,
): { get: () => T[]; set: (next: T[]) => void; internal: Signal<T[]> } {
  return controlled<T[]>(value, defaultValue, onChange);
}

/** Toggle helper for boolean controlled props. */
export function toggle(
  state: { get: () => boolean; set: (next: boolean) => void },
): void {
  state.set(!state.get());
}
