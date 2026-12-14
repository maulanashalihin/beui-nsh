import { token } from "nsh";
import { Grid, Line, Plot, PlotAxis } from "nsh/base/plot";
import { ChartFrame, ChartLegend } from "./shared";

export interface BumpSeries {
  id: string;
  label: string;
  /** Rank per step (1 is top). */
  ranks: number[];
}

export interface BumpChartProps {
  series: BumpSeries[];
  height?: number;
  title?: string;
  accessibilityLabel?: string;
}

const TOKEN_NAMES = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"] as const;

/**
 * be-ui's BumpChart on NSH's Plot: one native line per series across
 * steps, ranks on a reversed scale so #1 rides the top.
 */
export function BumpChart(props: BumpChartProps) {
  const steps = Math.max(0, ...props.series.map((s) => s.ranks.length));
  const rows = Array.from({ length: steps }, (_, x) => ({ x }));
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Bump chart"}>
      <Plot
        data={rows}
        x="x"
        yScale={{ type: "linear", domain: [1, Math.max(2, props.series.length)], reverse: true }}
        style={{ height: props.height ?? 180, width: "100%" }}
        motion={{ appear: { duration: 600 }, update: { duration: 400 } }}
      >
        <Grid />
        <Each of={props.series} key={(s) => s.id}>
          {(s, index) => {
            const data = s().ranks.map((y, x) => ({ x, y }));
            const color = () => token(TOKEN_NAMES[index() % TOKEN_NAMES.length]);
            return <Line data={data} curve="natural" dot color={color} />;
          }}
        </Each>
        <PlotAxis placement="left" ticks={props.series.length} />
      </Plot>
      <ChartLegend
        items={props.series.map((s, i) => ({ label: s.label, color: token(TOKEN_NAMES[i % TOKEN_NAMES.length]) }))}
      />
    </ChartFrame>
  );
}
