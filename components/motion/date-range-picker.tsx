import { Calendar, DatePicker, type CalendarValue } from "nsh/base";

export type DateRangeValue = [string | null, string | null];

export interface DateRangePickerProps {
  /** [start, end] ISO dates (YYYY-MM-DD); nulls while picking. */
  value?: DateRangeValue | null;
  defaultValue?: DateRangeValue | null;
  onChange?: (value: DateRangeValue) => void;
  /** Months side by side. Default: 1 */
  numberOfMonths?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
}

/**
 * be-ui's DateRangePicker on NSH's base DatePicker in range mode: pill
 * field, calendar panel (sheet on phones), first press starts the range,
 * second ends it. Values are ISO date strings, as the base calendar uses.
 */
export function DateRangePicker(props: DateRangePickerProps) {
  const toCalendar = (v?: DateRangeValue | null): CalendarValue =>
    v ? [v[0], v[1]] : null;
  return (
    <DatePicker
      range
      value={toCalendar(props.value)}
      defaultValue={toCalendar(props.defaultValue)}
      numberOfMonths={props.numberOfMonths}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel ?? "Date range"}
      dateFormat="yyyy-MM-dd"
      onChange={({ value }) => {
        if (Array.isArray(value)) props.onChange?.([value[0] ?? null, value[1] ?? null]);
      }}
      popupClass="rounded-2xl border border-border bg-background p-3 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)]"
      calendarClass="bg-background"
      itemClass="size-9 items-center justify-center rounded-full text-sm text-foreground hover:bg-muted selected:bg-primary selected:text-primary-foreground data-range-start:bg-primary/15 data-range-end:bg-primary/15 in-range:bg-primary/10"
    />
  );
}

export { Calendar as _CalendarUnused };
