import { Text, View } from "nsh";
import { ChartFrame } from "./shared";
import { cn } from "../../lib/utils";

export interface FunnelStage {
  label: string;
  value: number;
}

export interface FunnelChartProps {
  stages: FunnelStage[];
  /** Unit noun shown after values, e.g. "users". */
  unit?: string;
  formatValue?: (n: number) => string;
  title?: string;
  accessibilityLabel?: string;
}

/**
 * be-ui's FunnelChart on NSH: centered stage bars narrowing by share,
 * conversion between steps beneath. (Web draws trapezoids; native bars
 * read the same funnel at every width.)
 */
export function FunnelChart(props: FunnelChartProps) {
  const max = Math.max(1, ...props.stages.map((s) => s.value));
  const format = props.formatValue ?? ((n: number) => `${n.toLocaleString("en-US")}`);
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Funnel chart"}>
      <View class="w-full items-center gap-1.5">
        <Each of={props.stages} key={(stage) => stage.label}>
          {(stage, index) => {
            const item = stage();
            const share = item.value / max;
            const prev = index() > 0 ? props.stages[index() - 1].value : 0;
            const conv = index() > 0 && prev > 0 ? Math.round((item.value / prev) * 100) : null;
            return (
              <View class="w-full items-center gap-1.5">
                <If when={conv !== null}>
                  <Text class="text-[11px] tabular-nums text-muted-foreground">{`${conv}%`}</Text>
                </If>
                <View
                  style={{ width: `${Math.max(18, share * 100)}%` }}
                  class={cn(
                    "h-11 items-center justify-center rounded-xl px-3",
                    index() === 0 ? "bg-primary" : "bg-accent/70",
                  )}
                >
                  <Text
                    class={cn(
                      "text-sm font-medium whitespace-nowrap",
                      index() === 0 ? "text-primary-foreground" : "text-accent-foreground",
                    )}
                  >
                    {`${item.label} · ${format(item.value)}${props.unit ? ` ${props.unit}` : ""}`}
                  </Text>
                </View>
              </View>
            );
          }}
        </Each>
      </View>
    </ChartFrame>
  );
}
