import { Text, View } from "nsh";
import { ChartFrame } from "./shared";
import { cn } from "../../lib/utils";

export interface ReturnsCalendarProps {
  /** Month label, e.g. "December 2026". */
  label?: string;
  /** Daily returns by ISO date (YYYY-MM-DD), in percent (1.2 = +1.2%). */
  returns: Record<string, number>;
  /** First day of the month grid shown. */
  year: number;
  month: number; // 1..12
  title?: string;
  accessibilityLabel?: string;
  className?: string;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const iso = (y: number, m: number, d: number): string =>
  `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/**
 * be-ui's ReturnsCalendar on NSH: a month grid where each day cell tints
 * green/red by its return, with the percent printed (the web shows it
 * only when the grid is wide enough; native cells keep the figure).
 */
export function ReturnsCalendar(props: ReturnsCalendarProps) {
  const first = new Date(props.year, props.month - 1, 1);
  const daysInMonth = new Date(props.year, props.month, 0).getDate();
  const lead = first.getDay();
  const cells: ({ day: number; ret?: number } | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      return { day, ret: props.returns[iso(props.year, props.month, day)] };
    }),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const bgFor = (ret?: number): string => {
    if (ret === undefined || ret === 0) return "bg-muted";
    const a = Math.min(0.85, 0.18 + Math.abs(ret) * 0.22);
    return ret > 0 ? `rgba(47,174,110,${a})` : `rgba(216,69,61,${a})`;
  };

  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Returns calendar"}>
      <View class={cn("w-full gap-1.5 rounded-2xl border border-border bg-card p-3", props.className)}>
        <View class="flex-row items-center justify-between px-1 pb-1">
          <Text class="text-sm font-medium text-foreground">{props.label ?? `${props.year}-${String(props.month).padStart(2, "0")}`}</Text>
        </View>
        <View class="flex-row">
          <Each of={WEEKDAYS} key={(d) => d}>
            {(d) => (
              <View class="flex-1 items-center">
                <Text class="text-[10px] font-medium text-muted-foreground">{d()}</Text>
              </View>
            )}
          </Each>
        </View>
        <Each of={cells} key={(cell, index) => `c${index}`}>
          {(cell) => {
            const item = cell();
            if (!item) return <View class="flex-1" style={{ height: 44 }} />;
            return (
              <View class="flex-1 px-0.5">
                <View
                  style={{ height: 44, backgroundColor: bgFor(item.ret) }}
                  class="items-center justify-center rounded-lg"
                >
                  <Text class="text-[11px] font-medium text-foreground">{`${item.day}`}</Text>
                  {item.ret !== undefined ? (
                    <Text class="text-[9px] tabular-nums text-foreground">
                      {`${item.ret > 0 ? "+" : ""}${item.ret.toFixed(1)}%`}
                    </Text>
                  ) : null}
                </View>
              </View>
            );
          }}
        </Each>
      </View>
    </ChartFrame>
  );
}

