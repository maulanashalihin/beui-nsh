import { Text, View } from "nsh";
import { DatePicker, type DatePickerValue } from "nsh/base";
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
  /** Called with a complete range (and with [start, null] mid-pick via onChangeStart). */
  onChange?: (value: DateRangeValue) => void;
  onChangeStart?: (value: DateRangeValue) => void;
  presets?: DateRangePreset[];
  /** Months side by side. Default: 1 */
  numberOfMonths?: number;
  placeholder?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const pretty = (iso: string | null): string => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[(m ?? 1) - 1]} ${d}, ${y}`;
};

/**
 * be-ui's DateRangePicker on NSH's base DatePicker in range mode.
 * The base picker draws no trigger of its own — the app supplies it —
 * so this wrapper provides the pill trigger (formatted range or
 * placeholder), brand popup panel, presets column and clear button.
 * First day press starts the range, second ends it and closes.
 */
export function DateRangePicker(props: DateRangePickerProps) {
  const toCalendar = (v?: DateRangeValue | null): DatePickerValue =>
    v ? [v[0], v[1]] : null;
  const label = () => {
    const v = props.value ?? props.defaultValue;
    if (v?.[0] && v?.[1]) return `${pretty(v[0])} → ${pretty(v[1])}`;
    if (v?.[0]) return pretty(v[0]);
    return props.placeholder ?? "Pick a date range";
  };
  const hasValue = () => {
    const v = props.value ?? props.defaultValue;
    return Boolean(v?.[0]);
  };
  return (
    <DatePicker
      range
      value={toCalendar(props.value)}
      defaultValue={toCalendar(props.defaultValue)}
      numberOfMonths={props.numberOfMonths}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel ?? "Date range"}
      dateFormat="yyyy-MM-dd"
      offset={4}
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
      itemClass="h-8 min-w-8 items-center justify-center rounded-full text-sm text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring selected:bg-primary selected:text-primary-foreground disabled:opacity-40 data-range-middle:bg-primary/10 data-range-preview-middle:bg-primary/10 data-today:font-semibold"
      trigger={
        <View
          class={cn(
            "h-10 flex-row cursor-pointer items-center gap-2 rounded-full border border-border bg-background px-4",
            "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
            props.className,
          )}
        >
          <Text class="text-sm text-muted-foreground">{"▦"}</Text>
          <Text class={cn("flex-1 text-sm", hasValue() ? "text-foreground" : "text-muted-foreground")}>
            {label()}
          </Text>
          <Text class="text-xs text-muted-foreground">{"⌄"}</Text>
        </View>
      }
    />
  );
}
