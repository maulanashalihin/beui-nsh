import { token } from "nsh";
import { Bar, Grid, Plot, PlotAxis } from "nsh/base/plot";
import { ChartFrame } from "./shared";

export interface VolumeBin {
  label: string;
  volume: number;
}

export interface VolumeProfileProps {
  data: VolumeBin[];
  height?: number;
  title?: string;
  accessibilityLabel?: string;
}

/**
 * be-ui's VolumeProfile on NSH's Plot: horizontal traded-volume bars per
 * price bin, the point of control (max bin) in accent, the rest muted.
 */
export function VolumeProfile(props: VolumeProfileProps) {
  const max = Math.max(0, ...props.data.map((d) => d.volume));
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Volume profile"}>
      <Plot
        data={props.data}
        x="volume"
        y="label"
        yScale={{ type: "band" }}
        style={{ height: props.height ?? 200, width: "100%" }}
        motion={{ appear: { duration: 600 }, update: { duration: 400 } }}
      >
        <Grid />
        <Bar
          value="volume"
          cornerRadii={{ topLeft: 4, bottomLeft: 4, topRight: 4, bottomRight: 4 }}
          color={(d: VolumeBin) => (d.volume >= max ? token("accent") : token("chart-1"))}
        />
        <PlotAxis placement="bottom" ticks={4} />
        <PlotAxis placement="left" ticks={0} />
      </Plot>
    </ChartFrame>
  );
}
