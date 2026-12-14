import { Text, View } from "nsh";
import { ChartFrame } from "./shared";
import { cn } from "../../lib/utils";

export type StatusCell = "up" | "degraded" | "down" | "unknown";

export interface StatusRow {
  label: string;
  cells: StatusCell[];
}

export interface StatusBarProps {
  rows: StatusRow[];
  title?: string;
  accessibilityLabel?: string;
  className?: string;
}

const CELL_CLASS: Record<StatusCell, string> = {
  up: "bg-success",
  degraded: "bg-warning",
  down: "bg-destructive",
  unknown: "bg-muted",
};

const LEGEND: { status: StatusCell; label: string }[] = [
  { status: "up", label: "Operational" },
  { status: "degraded", label: "Degraded" },
  { status: "down", label: "Outage" },
  { status: "unknown", label: "No data" },
];

/**
 * be-ui's StatusBar chart on NSH: one segmented bar per service — each
 * cell a minute of health, colored by state, legend beneath.
 */
export function StatusBar(props: StatusBarProps) {
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Status bar"}>
      <View class={cn("w-full gap-2", props.className)}>
        <Each of={props.rows} key={(row) => row.label}>
          {(row) => (
            <View class="flex-row items-center gap-3">
              <Text class="w-24 shrink-0 text-sm text-foreground line-clamp-1">
                {row().label}
              </Text>
              <View class="flex-1 flex-row gap-1">
                <Each of={row().cells} key={(cell, index) => `${cell}-${index}`}>
                  {(cell) => (
                    <View
                      accessibilityLabel={cell()}
                      style={{ height: 26 }}
                      class={cn("flex-1 rounded-md", CELL_CLASS[cell()])}
                    />
                  )}
                </Each>
              </View>
            </View>
          )}
        </Each>
        <View class="flex-row flex-wrap gap-3 pt-1">
          <Each of={LEGEND} key={(entry) => entry.status}>
            {(entry) => (
              <View class="flex-row items-center gap-1.5">
                <View class={cn("size-2.5 rounded-sm", CELL_CLASS[entry().status])} />
                <Text class="text-xs text-muted-foreground">{entry().label}</Text>
              </View>
            )}
          </Each>
        </View>
      </View>
    </ChartFrame>
  );
}
