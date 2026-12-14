import { Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { formatAmount } from "../casino/format";
import { cn } from "../../lib/utils";

export interface FlightSeatMapProps {
  /** Seat rows. Default: 8 */
  rows?: number;
  /** Taken seat labels, e.g. "3C". */
  taken?: string[];
  /** Selected seat labels (controlled). */
  value?: string[];
  defaultValue?: string[];
  onChange?: (seats: string[]) => void;
  /** Price per seat. Default: 49 */
  price?: number;
  currency?: string;
  className?: string;
}

const COLUMNS = ["A", "B", "C", "D", "E", "F"];

/**
 * be-ui's FlightSeatMap on NSH: a 3-3 cabin — tap seats to pick them
 * (taken ones dimmed out), the footer totals the party. Selection is
 * capped only by the seats you tap; the caller validates.
 */
export function FlightSeatMap(props: FlightSeatMapProps) {
  const state = controlled(() => props.value, props.defaultValue ?? [], props.onChange);
  const rows = Math.max(1, Math.round(props.rows ?? 8));
  const taken = new Set(props.taken ?? []);
  const price = props.price ?? 49;
  const currency = props.currency ?? "$";
  const toggle = (seat: string) => {
    if (taken.has(seat)) return;
    const current = state.get();
    state.set(current.includes(seat) ? current.filter((s) => s !== seat) : [...current, seat].sort());
  };
  return (
    <View class={cn("w-full max-w-80 gap-3 rounded-3xl border border-border bg-card p-4", props.className)}>
      <View class="flex-row items-center justify-between px-1">
        <Text class="text-sm font-medium text-foreground">Select seats</Text>
        <Text class="text-xs text-muted-foreground">
          {`${state.get().length} seat${state.get().length === 1 ? "" : "s"} · ${formatAmount(state.get().length * price, currency)}`}
        </Text>
      </View>
      <View class="flex-row items-center justify-center gap-4 pb-1">
        <Each of={COLUMNS.slice(0, 3)} key={(c) => c}>
          {(c) => modeText(c())}
        </Each>
        <View style={{ width: 26 }} />
        <Each of={COLUMNS.slice(3)} key={(c) => c}>
          {(c) => modeText(c())}
        </Each>
      </View>
      <Each of={Array.from({ length: rows }, (_, i) => i + 1)} key={(r) => `${r}`}>
        {(row) => (
          <View class="flex-row items-center justify-center gap-2">
            <Each of={COLUMNS.slice(0, 3)} key={(c) => `${c}`}>
              {(c) => seat(`${row()}${c()}`)}
            </Each>
            <View style={{ width: 26 }} class="items-center">
              <Text class="font-mono text-[10px] text-muted-foreground">{`${row()}`}</Text>
            </View>
            <Each of={COLUMNS.slice(3)} key={(c) => `${c}`}>
              {(c) => seat(`${row()}${c()}`)}
            </Each>
          </View>
        )}
      </Each>
      <View class="flex-row flex-wrap items-center justify-center gap-4 pt-1">
        <Legend className="bg-card border border-border" label="Available" />
        <Legend className="bg-primary" label="Selected" />
        <Legend className="bg-muted" label="Taken" />
      </View>
    </View>
  );

  function modeText(letter: string) {
    return (
      <View style={{ width: 34 }} class="items-center">
        <Text class="text-[11px] font-medium text-muted-foreground">{letter}</Text>
      </View>
    );
  }
  function seat(label: string) {
    return (
      <View
        role="button"
        accessibilityLabel={`Seat ${label}${taken.has(label) ? ", taken" : ""}`}
        onPress={() => toggle(label)}
        style={{ width: 34, height: 30 }}
        class="items-center justify-center rounded-lg border border-border text-[11px] font-medium"
        classList={{
          "cursor-not-allowed bg-muted text-muted-foreground/50": taken.has(label),
          "cursor-pointer bg-primary text-primary-foreground": !taken.has(label) && state.get().includes(label),
          "cursor-pointer bg-card text-foreground hover:bg-muted": !taken.has(label) && !state.get().includes(label),
        }}
      >
        <Text class="text-[11px] font-medium">{label}</Text>
      </View>
    );
  }
}

function Legend(props: { className: string; label: string }) {
  return (
    <View class="flex-row items-center gap-1.5">
      <View class={cn("size-3.5 rounded-md", props.className)} />
      <Text class="text-[11px] text-muted-foreground">{props.label}</Text>
    </View>
  );
}

