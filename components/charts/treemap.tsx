import { token } from "nsh";
import { Plot, Treemap } from "nsh/base/plot";
import { ChartFrame } from "./shared";

export interface TreemapNode {
  id: string;
  parent: string;
  value: number;
}

export interface TreemapChartProps {
  data: TreemapNode[];
  height?: number;
  title?: string;
  accessibilityLabel?: string;
}

/**
 * be-ui's Treemap on NSH's Plot Treemap: nested rectangles by value with
 * category colors and small inner gaps.
 */
export function TreemapChart(props: TreemapChartProps) {
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Treemap"}>
      <Plot
        data={props.data}
        colorScale={{ type: "ordinal", range: [token("chart-1"), token("chart-2"), token("chart-3"), token("chart-4"), token("chart-5")] }}
        style={{ height: props.height ?? 200, width: "100%" }}
        motion={{ appear: { duration: 700 }, update: { duration: 400 } }}
      >
        <Treemap
          id="id"
          parent="parent"
          value="value"
          color="parent"
          paddingInner={3}
          paddingOuter={0}
          cornerRadii={8}
        />
      </Plot>
    </ChartFrame>
  );
}
