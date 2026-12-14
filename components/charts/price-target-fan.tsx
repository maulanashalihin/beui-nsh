import { token } from "nsh";
import { Grid, Line, Plot, PlotAxis, Rule } from "nsh/base/plot";
import { ChartFrame, ChartLegend } from "./shared";

export interface PriceTarget {
  label: string;
  /** Target price at the horizon. */
  price: number;
  color?: string;
}

export interface PriceTargetFanProps {
  currentPrice: number;
  targets: PriceTarget[];
  /** Months to the horizon. Default: 12 */
  horizonMonths?: number;
  height?: number;
  formatPrice?: (n: number) => string;
  title?: string;
  accessibilityLabel?: string;
}

/**
 * be-ui's PriceTargetFan on NSH's Plot: scenario lines easing from the
 * current price out to each target at the horizon, current price ruled.
 */
export function PriceTargetFan(props: PriceTargetFanProps) {
  const months = props.horizonMonths ?? 12;
  const format = props.formatPrice ?? ((n: number) => `$${n.toFixed(0)}`);
  const series = props.targets.map((target) => {
    const data = Array.from({ length: 13 }, (_, i) => {
      const t = i / 12;
      const eased = 1 - (1 - t) * (1 - t);
      return { x: Math.round(t * months), y: props.currentPrice + (target.price - props.currentPrice) * eased };
    });
    return { ...target, data };
  });
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Price target fan"}>
      <Plot
        data={series[0]?.data ?? []}
        x="x"
        y="y"
        style={{ height: props.height ?? 190, width: "100%" }}
        motion={{ appear: { duration: 700 }, update: { duration: 400 } }}
      >
        <Grid />
        <Rule value={() => props.currentPrice} color={() => token("muted-foreground")} />
        <Each of={series} key={(s) => s.label}>
          {(s, index) => (
            <Line
              data={s().data}
              curve="natural"
              color={() => s().color || token("chart-1")}
            />
          )}
        </Each>
        <PlotAxis placement="left" ticks={4} format={(v) => format(v)} />
        <PlotAxis placement="bottom" ticks={4} format={(v) => `${v}mo`} />
      </Plot>
      <ChartLegend items={series.map((s) => ({ label: `${s.label} ${format(s.price)}`, color: s.color || token("chart-1") }))} />
    </ChartFrame>
  );
}
