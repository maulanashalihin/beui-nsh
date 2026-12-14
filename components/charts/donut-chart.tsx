import { token, Text, View } from "nsh";
import { Pie, Plot } from "nsh/base/plot";
import { ChartFrame, ChartLegend } from "./shared";

export interface DonutSlice {
  label: string;
  value: number;
  color?: string;
}

export interface DonutChartProps {
  data: DonutSlice[];
  size?: number;
  /** Center label, e.g. a total. */
  centerLabel?: string;
  centerValue?: string;
  title?: string;
  accessibilityLabel?: string;
}

const TOKEN_NAMES = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"] as const;

/**
 * be-ui's DonutChart on NSH's Plot Pie: padded slices with hover lift, a
 * center total, and a legend. Slice colors come from chart tokens.
 */
export function DonutChart(props: DonutChartProps) {
  const size = props.size ?? 180;
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Donut chart"}>
      <View class="items-center gap-3">
        <View style={{ width: size, height: size }} class="relative items-center justify-center">
          <Plot
            data={props.data}
            style={{ width: size, height: size }}
            motion={{ appear: { duration: 600 }, update: { duration: 400 } }}
          >
            <Pie
              value="value"
              innerRadius="62%"
              outerRadius="92%"
              padAngle={2}
              cornerRadius={4}
              hoverLift={5}
              color={(d: DonutSlice) => {
                const i = props.data.findIndex((s) => s.label === d.label);
                return d.color || token(TOKEN_NAMES[Math.max(0, i) % TOKEN_NAMES.length]);
              }}
            />
          </Plot>
          <View class="pointer-events-none absolute inset-0 items-center justify-center">
            <Text class="text-xl font-semibold tabular-nums text-foreground">{props.centerValue ?? ""}</Text>
            <Text class="text-xs text-muted-foreground">{props.centerLabel ?? ""}</Text>
          </View>
        </View>
        <ChartLegend
          items={props.data.map((s, i) => ({
            label: s.label,
            color: s.color || token(TOKEN_NAMES[i % TOKEN_NAMES.length]),
          }))}
        />
      </View>
    </ChartFrame>
  );
}
