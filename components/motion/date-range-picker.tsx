import { signal, Text, View } from "nsh";
import { DatePicker, type CalendarEntry, type DatePickerValue } from "nsh/base";
import { Button } from "./button";
import { cn } from "../../lib/utils";

export type DateRangeValue = [string | null, string | null];

export interface DateRangePreset {
  label: string;
  value: [string, string];
  description?: string;
}

export interface DateRangePickerProps {
  /** [start, end] ISO dates (YYYY-MM-DD); nulls while picking. */
  value?: DateRangeValue | null;
  defaultValue?: DateRangeValue | null;
  /** Called with a complete range when the second day lands. */
  onChange?: (value: DateRangeValue) => void;
  /** Called with [start, null] when the first day lands. */
  onChangeStart?: (value: DateRangeValue) => void;
  presets?: DateRangePreset[];
  /** Months side by side. Default: 1 */
  numberOfMonths?: number;
  placeholder?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_FULL = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const parseIso = (iso: string): [number, number, number] =>
  iso.split("-").map(Number) as [number, number, number];

/** "Dec 1, 2026" for one date; ranges shorten the repeated year. */
const prettyRange = (v: DateRangeValue): string => {
  const [start, end] = v;
  if (!start) return "";
  const [sy, sm, sd] = parseIso(start);
  const startLabel = `${MONTHS_SHORT[sm - 1]} ${sd}`;
  if (!end) return `${startLabel}, ${sy}`;
  const [ey, em, ed] = parseIso(end);
  return ey === sy
    ? `${startLabel} → ${MONTHS_SHORT[em - 1]} ${ed}, ${sy}`
    : `${startLabel}, ${sy} → ${MONTHS_SHORT[em - 1]} ${ed}, ${ey}`;
};

const nightsBetween = (v: DateRangeValue): number | null => {
  if (!v[0] || !v[1]) return null;
  const [sy, sm, sd] = parseIso(v[0]);
  const [ey, em, ed] = parseIso(v[1]);
  const diff = Math.round((Date.UTC(ey, em - 1, ed) - Date.UTC(sy, sm - 1, sd)) / 86_400_000);
  return diff >= 0 ? diff : null;
};

/** Calendar cells drawn by hand where the base defaults are bare numbers. */
function renderCalendarItem(entry: CalendarEntry) {
  switch (entry.kind) {
    case "weekday":
      return (
        <Text class="text-[11px] font-medium text-muted-foreground">
          {WEEKDAYS[entry.value] ?? ""}
        </Text>
      );
    case "previous":
      return <Text class="text-base text-muted-foreground">{"‹"}</Text>;
    case "next":
      return <Text class="text-base text-muted-foreground">{"›"}</Text>;
    case "monthToggle":
      return (
        <Text class="text-sm font-medium whitespace-nowrap text-foreground">
          {MONTHS_FULL[entry.month - 1] ?? `${entry.month}`}
        </Text>
      );
    case "yearToggle":
      return (
        <Text class="text-sm font-medium text-foreground">{`${entry.value}`}</Text>
      );
    case "month":
      return (
        <Text class="text-sm text-foreground">{MONTHS_SHORT[entry.value - 1] ?? ""}</Text>
      );
    case "year":
      return <Text class="text-sm text-foreground">{`${entry.value}`}</Text>;
    default:
      return (
        <Text class={cn("text-sm", entry.today ? "font-semibold" : undefined)}>
          {`${entry.value}`}
        </Text>
      );
  }
}

/**
 * be-ui's DateRangePicker on NSH's base DatePicker in range mode.
 * The base picker draws no trigger of its own — the app supplies it —
 * so this wrapper provides the pill trigger (formatted range or
 * placeholder), brand popup with presets, a hand-labelled calendar
 * (weekday/month names instead of the base numerals), a summary
 * footer, and the clear action. First day press starts the range,
 * second ends it; the popup stays open for the footer Done/Clear.
 */
export function DateRangePicker(props: DateRangePickerProps) {
  const open = signal(false);
  const toCalendar = (v?: DateRangeValue | null): DatePickerValue =>
    v ? [v[0], v[1]] : null;
  const current = (): DateRangeValue => props.value ?? props.defaultValue ?? [null, null];
  const label = () => {
    const v = current();
    return v[0] ? prettyRange(v) : (props.placeholder ?? "Pick a date range");
  };
  const hasValue = () => Boolean(current()[0]);
  const nights = () => nightsBetween(current());

  return (
    <DatePicker
      range
      value={props.value !== undefined ? toCalendar(props.value) : undefined}
      defaultValue={toCalendar(props.defaultValue)}
      numberOfMonths={props.numberOfMonths}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel ?? "Date range"}
      dateFormat="yyyy-MM-dd"
      offset={4}
      open={open()}
      onOpenChange={({ open: next }) => open.set(next)}
      presets={(props.presets ?? []).map((p) => ({
        label: p.label,
        value: [p.value[0], p.value[1]] as DatePickerValue,
        description: p.description,
      }))}
      presetClass="cursor-pointer rounded-lg px-2.5 py-1.5 text-sm text-foreground hover:bg-muted focus:bg-muted"
      presetDescriptionClass="text-xs text-muted-foreground"
      cleanable
      clearButton={<Text class="text-sm text-muted-foreground">{"×"}</Text>}
      clearButtonAccessibilityLabel="Clear date range"
      clearButtonClass="size-8 cursor-pointer items-center justify-center rounded-full hover:bg-muted"
      onChange={({ value }) => {
        if (Array.isArray(value)) props.onChange?.([value[0] ?? null, value[1] ?? null]);
      }}
      onChangeStart={({ value }) => {
        if (Array.isArray(value)) props.onChangeStart?.([value[0] ?? null, value[1] ?? null]);
      }}
      popupClass="rounded-2xl border border-border bg-background p-3 text-foreground shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)] transition-opacity duration-100"
      popupStartingClass="opacity-0"
      popupEndingClass="opacity-0"
      backdropClass="bg-black/40"
      contentClass="flex-row gap-3"
      calendarClass="bg-background text-foreground"
      headerClass="flex-row items-center justify-between px-1 pb-1"
      rowClass="flex-row justify-between"
      itemClass="h-8 min-w-8 items-center justify-center rounded-full text-sm text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring selected:bg-primary selected:text-primary-foreground disabled:opacity-40 data-range-middle:bg-primary/10 data-range-preview-middle:bg-primary/10 data-outside:text-muted-foreground/50 data-outside:opacity-60 data-today:font-semibold"
      renderItem={renderCalendarItem}
      footer={
        <View class="flex-row items-center justify-between gap-2 pt-3">
          <Text class="flex-1 text-xs text-muted-foreground line-clamp-1">
            {hasValue()
              ? nights() !== null
                ? `${prettyRange(current())} · ${nights()} night${nights() === 1 ? "" : "s"}`
                : prettyRange(current())
              : "Select a start and end date"}
          </Text>
          <View class="flex-row gap-2">
            <Button
              size="sm"
              variant="ghost"
              disabled={!hasValue()}
              onPress={() => props.onChange?.([null, null])}
            >
              <Text class="text-muted-foreground">Clear</Text>
            </Button>
            <Button size="sm" onPress={() => open.set(false)}>
              <Text>Done</Text>
            </Button>
          </View>
        </View>
      }
      trigger={
        <View
          class={cn(
            "h-10 flex-row cursor-pointer items-center gap-2 rounded-full border border-border bg-background px-4",
            "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
            props.className,
          )}
        >
          <Text class="text-sm text-muted-foreground">{"▦"}</Text>
          <Text class={cn("flex-1 text-sm whitespace-nowrap", hasValue() ? "text-foreground" : "text-muted-foreground")}>
            {label()}
          </Text>
          <Text class="text-xs text-muted-foreground">{"⌄"}</Text>
        </View>
      }
    />
  );
}
