import { token } from "nsh";
import { Bar, Grid, Plot, PlotAxis } from "nsh/base/plot";
import { ChartFrame } from "./shared";

export interface BarDatum {
  label: string;
  value: number;
}

export interface BarChartProps {
  data: BarDatum[];
  height?: number;
  /** Corner radius of bar tops. Default: 6 */
  radius?: number;
  showAxis?: boolean;
  title?: string;
  accessibilityLabel?: string;
}

/**
 * be-ui's BarChart on NSH's Plot: band-scale bars with rounded tops,
 * grid and left axis; the pointer reports each bar (native inspector).
 */
export function BarChart(props: BarChartProps) {
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Bar chart"}>
      <Plot
        data={props.data}
        x="label"
        y="value"
        xScale={{ type: "band" }}
        style={{ height: props.height ?? 180, width: "100%" }}
        motion={{ appear: { duration: 600 }, update: { duration: 400 } }}
      >
        <Grid />
        <Bar value="value" cornerRadii={{ topLeft: props.radius ?? 6, topRight: props.radius ?? 6 }} color={() => token("chart-1")} />
        {props.showAxis !== false ? (
          <>
            <PlotAxis placement="bottom" ticks={0} />
            <PlotAxis placement="left" ticks={4} />
          </>
        ) : null}
      </Plot>
    </ChartFrame>
  );
}
