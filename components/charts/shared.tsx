import { Text, View, type JSX } from "nsh";
import { cn } from "../../lib/utils";

export interface ChartPoint {
  x: number;
  y: number;
}

export interface ChartSeries {
  label: string;
  color: string;
  data: ChartPoint[];
}

export function ChartFrame(props: {
  title?: string;
  accessibilityLabel?: string;
  className?: string;
  children?: JSX.Element;
}) {
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? props.title}
      class={cn("w-full gap-2", props.className)}
    >
      {props.title ? (
        <Text class="text-sm font-medium text-foreground">{props.title}</Text>
      ) : null}
      {props.children}
    </View>
  );
}

export function ChartLegend(props: { items: { label: string; color: string }[] }) {
  return (
    <View class="flex-row flex-wrap items-center gap-3">
      <Each of={props.items} key={(item) => item.label}>
        {(item) => (
          <View class="flex-row items-center gap-1.5">
            <View style={{ backgroundColor: item().color }} class="size-2.5 rounded-full" />
            <Text class="text-xs text-muted-foreground">{item().label}</Text>
          </View>
        )}
      </Each>
    </View>
  );
}
