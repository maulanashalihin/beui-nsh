import { token } from "nsh";
import { Area, Line, Plot } from "nsh/base/plot";
import { cn } from "../../lib/utils";

export interface SparklineProps {
  data: number[];
  height?: number;
  width?: number;
  fill?: boolean;
  className?: string;
  accessibilityLabel?: string;
}

/**
 * be-ui's Sparkline on NSH's Plot: a bare line (no axes, no inspector)
 * sized for table cells and stat cards; live values re-shape natively.
 */
export function Sparkline(props: SparklineProps) {
  const rows = props.data.map((y, x) => ({ x, y }));
  return (
    <Plot
      data={rows}
      x="x"
      y="y"
      interactive={false}
      accessibilityLabel={props.accessibilityLabel}
      style={{ height: props.height ?? 36, width: props.width ?? 120 }}
      class={cn("shrink-0", props.className)}
      motion={{ appear: { duration: 500 }, update: { duration: 350 } }}
    >
      {props.fill ? (
        <Area data={rows} curve="natural" backgroundStyle={{ fill: token("chart-1"), opacity: 0.15 }} />
      ) : null}
      <Line data={rows} curve="natural" color={() => token("chart-1")} />
    </Plot>
  );
}
