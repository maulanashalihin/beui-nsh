import { Canvas, Text, View } from "nsh";
import { ChartFrame } from "./shared";
import { cn } from "../../lib/utils";

export interface LiquidityHeatmapProps {
  /** Rows are price levels (top first), columns are time steps. */
  data: number[][];
  priceLabels?: string[];
  height?: number;
  title?: string;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's LiquidityHeatmap on NSH: a Canvas liquidity surface — teal
 * intensity by resting size over time × price, the brightest pockets
 * showing where orders stack.
 */
export function LiquidityHeatmap(props: LiquidityHeatmapProps) {
  const height = props.height ?? 190;
  return (
    <View class={cn("w-full gap-2", props.className)}>
      <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Liquidity heatmap"}>
        <Canvas
          style={{ height, width: "100%" }}
          draw={(cx, size) => {
            const rows = props.data;
            if (rows.length === 0 || size.width < 10) return;
            let max = 0;
            for (const row of rows) for (const v of row) max = Math.max(max, v);
            const padL = 46;
            const padB = 16;
            const plotW = size.width - padL - 6;
            const plotH = size.height - padB - 6;
            cx.clearRect(0, 0, size.width, size.height);
            const cols = rows[0]?.length ?? 0;
            if (cols === 0) return;
            const cw = plotW / cols;
            const ch = plotH / rows.length;
            rows.forEach((row, r) => {
              row.forEach((v, c) => {
                const t = max > 0 ? v / max : 0;
                const light = 93 - t * 52;
                cx.fillStyle = `hsl(190 75% ${light}%)`;
                cx.fillRect(padL + c * cw + 0.5, 6 + r * ch + 0.5, cw - 1, ch - 1);
              });
            });
            cx.font = "10px monospace";
            cx.fillStyle = "#767676";
            rows.forEach((_, r) => {
              if (r % Math.ceil(rows.length / 6 || 1) === 0) {
                cx.fillText(props.priceLabels?.[r] ?? `${r}`, 2, 6 + r * ch + ch / 2 + 3);
              }
            });
          }}
        />
        <View class="flex-row items-center gap-2">
          <Text class="text-xs text-muted-foreground">Thin</Text>
          <View class="h-2 flex-1 flex-row overflow-hidden rounded-full">
            {[93, 80, 67, 54, 41].map((l) => (
              <View style={{ backgroundColor: `hsl(190 75% ${l}%)` }} class="h-full flex-1" />
            ))}
          </View>
          <Text class="text-xs text-muted-foreground">Deep</Text>
        </View>
      </ChartFrame>
    </View>
  );
}
