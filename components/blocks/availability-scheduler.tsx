import { signal, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface AvailabilitySchedulerProps {
  /** Selected cells as "day-hour" ids, e.g. "mon-9". */
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  /** Days shown. Default: Mon–Fri. */
  days?: string[];
  /** First hour. Default: 9 */
  startHour?: number;
  /** Last hour inclusive. Default: 17 */
  endHour?: number;
  disabled?: boolean;
  className?: string;
}

const DAY_IDS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/**
 * be-ui's AvailabilityScheduler on NSH: a weekly grid you paint by
 * tapping or dragging across cells; the selection reads back as
 * "day-hour" ids in order.
 */
export function AvailabilityScheduler(props: AvailabilitySchedulerProps) {
  const state = controlled(() => props.value, props.defaultValue ?? [], props.onChange);
  const painting = signal<boolean | null>(null);
  const days = props.days ?? DAY_NAMES.slice(0, 5);
  const dayIds = DAY_IDS.slice(0, days.length);
  const hours = Array.from(
    { length: (props.endHour ?? 17) - (props.startHour ?? 9) + 1 },
    (_, i) => (props.startHour ?? 9) + i,
  );

  const apply = (id: string, on: boolean) => {
    const current = state.get();
    const has = current.includes(id);
    if (on === has) return;
    const next = on ? [...current, id] : current.filter((c) => c !== id);
    const ordered = next.sort((a, b) => {
      const [da, ha] = a.split("-");
      const [db, hb] = b.split("-");
      return dayIds.indexOf(da) - dayIds.indexOf(db) || Number(ha) - Number(hb);
    });
    state.set(ordered);
  };

  return (
    <View
      accessibilityLabel="Availability"
      onResponderEnd={() => painting.set(null)}
      class={cn("w-full gap-1.5", props.className)}
    >
      <View class="flex-row gap-1.5">
        <View style={{ width: 36 }} />
        <Each of={days} key={(day) => day}>
          {(day) => (
            <View class="flex-1 items-center">
              <Text class="text-[11px] font-medium text-muted-foreground">{day()}</Text>
            </View>
          )}
        </Each>
      </View>
      <Each of={hours} key={(hour) => `${hour}`}>
        {(hour) => (
          <View class="flex-row items-center gap-1.5">
            <View style={{ width: 36 }}>
              <Text class="font-mono text-[10px] text-muted-foreground">{`${hour()}:00`}</Text>
            </View>
            <Each of={dayIds} key={(dayId) => dayId}>
              {(dayId) => {
                const id = `${dayId()}-${hour()}`;
                const selected = () => state.get().includes(id);
                return (
                  <View
                    role="button"
                    accessibilityLabel={`${dayId()} ${hour()}:00`}
                    onResponderMove={() => {
                      const mode = painting();
                      if (mode !== null) apply(id, mode);
                    }}
                    onResponderGrant={() => {
                      if (props.disabled) return;
                      const next = !selected();
                      painting.set(next);
                      apply(id, next);
                    }}
                    onMoveShouldSetResponder={() => painting() !== null}
                    style={{ height: 30 }}
                    class={cn(
                      "flex-1 rounded-lg border transition-colors",
                      selected()
                        ? "border-primary bg-primary"
                        : "border-border bg-background hover:bg-muted",
                    )}
                  />
                );
              }}
            </Each>
          </View>
        )}
      </Each>
      <Text class="pt-1 text-xs text-muted-foreground">
        {`${state.get().length} slot${state.get().length === 1 ? "" : "s"} selected`}
      </Text>
    </View>
  );
}
