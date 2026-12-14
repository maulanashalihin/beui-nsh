import { token } from "nsh";
import { Area, Grid, Line, Plot, PlotAxis } from "nsh/base/plot";
import { ChartFrame, ChartLegend, type ChartSeries } from "./shared";

export interface LineChartProps {
  series: ChartSeries[];
  height?: number;
  /** Fill under the first series. Default: true */
  fill?: boolean;
  showAxis?: boolean;
  title?: string;
  accessibilityLabel?: string;
}

const TOKEN_NAMES = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"] as const;

/**
 * be-ui's LineChart on NSH's Plot: native lines (natural curve), optional
 * area fill, grid + axes. Colors resolve from the theme's chart tokens;
 * series colors in data override by field when given as hex.
 */
export function LineChart(props: LineChartProps) {
  const height = props.height ?? 180;
  const first = props.series[0];
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Line chart"}>
      <Plot data={first?.data ?? []} x="x" y="y" style={{ height, width: "100%" }} motion={{ appear: { duration: 600 }, update: { duration: 400 } }}>
        <Grid />
        {props.fill !== false && first ? (
          <Area
            data={first.data}
            curve="natural"
            backgroundStyle={{ fill: props.fill ? token("chart-1") : "transparent", opacity: 0.12 }}
          />
        ) : null}
        <Each of={props.series} key={(s) => s.label}>
          {(s, index) => (
            <Line
              data={s().data}
              curve="natural"
              dot
              color={() => s().color || token(TOKEN_NAMES[index() % TOKEN_NAMES.length])}
            />
          )}
        </Each>
        {props.showAxis !== false ? (
          <>
            <PlotAxis placement="bottom" ticks={5} />
            <PlotAxis placement="left" ticks={4} />
          </>
        ) : null}
      </Plot>
      <ChartLegend
        items={props.series.map((s, i) => ({
          label: s.label,
          color: s.color || token(TOKEN_NAMES[i % TOKEN_NAMES.length]),
        }))}
      />
    </ChartFrame>
  );
}
