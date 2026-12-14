import { token } from "nsh";
import { Bar, Grid, Plot, PlotAxis } from "nsh/base/plot";
import { ChartFrame, ChartLegend } from "./shared";

export interface CompositionSlice {
  category: string;
  series: string;
  value: number;
}

export interface CompositionChartProps {
  data: CompositionSlice[];
  height?: number;
  title?: string;
  accessibilityLabel?: string;
}

const TOKEN_NAMES = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"] as const;

/**
 * be-ui's CompositionChart on NSH's Plot: one stacked band bar per
 * category (`Bar` stack), ordinal colors per series, legend below.
 */
export function CompositionChart(props: CompositionChartProps) {
  const seriesNames = [...new Set(props.data.map((d) => d.series))];
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Composition chart"}>
      <Plot
        data={props.data}
        x="category"
        y="value"
        xScale={{ type: "band" }}
        style={{ height: props.height ?? 180, width: "100%" }}
        motion={{ appear: { duration: 600 }, update: { duration: 400 } }}
      >
        <Grid />
        <Bar
          value="value"
          stack="series"
          cornerRadii={6}
          color={(d: CompositionSlice) => token(TOKEN_NAMES[Math.max(0, seriesNames.indexOf(d.series)) % TOKEN_NAMES.length])}
        />
        <PlotAxis placement="left" ticks={4} />
        <PlotAxis placement="bottom" ticks={0} />
      </Plot>
      <ChartLegend
        items={seriesNames.map((label, i) => ({ label, color: token(TOKEN_NAMES[i % TOKEN_NAMES.length]) }))}
      />
    </ChartFrame>
  );
}
