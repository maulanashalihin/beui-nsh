import { token } from "nsh";
import { Plot, Sankey } from "nsh/base/plot";
import { ChartFrame, ChartLegend } from "./shared";

export interface SankeyLinkData {
  source: string;
  target: string;
  value: number;
}

export interface SankeyChartProps {
  links: SankeyLinkData[];
  height?: number;
  title?: string;
  accessibilityLabel?: string;
}

/**
 * be-ui's SankeyChart on NSH's Plot Sankey: flows between named stages,
 * node width/end colors from the theme ramp; legend collects the nodes.
 */
export function SankeyChart(props: SankeyChartProps) {
  const nodes = [...new Set(props.links.flatMap((l) => [l.source, l.target]))];
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Sankey chart"}>
      <Plot
        data={[]}
        style={{ height: props.height ?? 200, width: "100%" }}
        motion={{ appear: { duration: 700 }, update: { duration: 400 } }}
      >
        <Sankey
          links={props.links.map((l) => ({
            source: nodes.indexOf(l.source),
            target: nodes.indexOf(l.target),
            value: l.value,
          }))}
          nodeWidth={14}
          nodePadding={18}
          nodeCornerRadius={4}
          linkStyle={{ fill: token("chart-1"), opacity: 0.35 }}
          nodeStyle={{ fill: token("chart-2") }}
        />
      </Plot>
      <ChartLegend items={nodes.map((label, i) => ({ label, color: token("chart-2") }))} />
    </ChartFrame>
  );
}
