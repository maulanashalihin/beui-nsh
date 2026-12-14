import { Text, View } from "nsh";
import { ChartFrame } from "./shared";
import { cn } from "../../lib/utils";

export interface HeatCalendarProps {
  /** 7 rows (Mon..Sun) × N week columns, levels 0..4. */
  weeks: number[][];
  title?: string;
  accessibilityLabel?: string;
  className?: string;
}

const LEVEL_CLASS = ["bg-muted", "bg-accent/25", "bg-accent/50", "bg-accent/75", "bg-accent"];

/**
 * be-ui's HeatCalendar on NSH: contribution-style grid — week columns,
 * weekday rows, accent intensity by level, Less→More legend.
 */
export function HeatCalendar(props: HeatCalendarProps) {
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Activity calendar"}>
      <View class={cn("w-full gap-2", props.className)}>
        <View class="flex-row gap-1">
          <Each of={props.weeks} key={(_, week) => `w${week}`}>
            {(week) => (
              <View class="flex-1 flex-col gap-1">
                <Each of={week()} key={(level, day) => `d${day}`}>
                  {(level) => (
                    <View
                      style={{ height: 14 }}
                      class={cn("flex-1 rounded-[3px]", LEVEL_CLASS[Math.max(0, Math.min(4, level()))])}
                    />
                  )}
                </Each>
              </View>
            )}
          </Each>
        </View>
        <View class="flex-row items-center justify-end gap-1.5">
          <Text class="text-xs text-muted-foreground">Less</Text>
          <Each of={LEVEL_CLASS} key={(c) => c}>
            {(c) => <View class={cn("size-3 rounded-[3px]", c())} />}
          </Each>
          <Text class="text-xs text-muted-foreground">More</Text>
        </View>
      </View>
    </ChartFrame>
  );
}
