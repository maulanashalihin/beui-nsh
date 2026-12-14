import { Canvas, token } from "nsh";
import { ChartFrame } from "./shared";

export interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface CandlestickChartProps {
  data: Candle[];
  height?: number;
  title?: string;
  accessibilityLabel?: string;
}

const UP = "#2fae6e";
const DOWN = "#d8453d";

/**
 * be-ui's CandlestickChart on NSH: Canvas candles — wick through the
 * range, body open→close, green up / red down, price ticks on the left.
 */
export function CandlestickChart(props: CandlestickChartProps) {
  const height = props.height ?? 200;
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Candlestick chart"}>
      <Canvas
        style={{ height, width: "100%" }}
        draw={(cx, size) => {
          const data = props.data;
          if (data.length === 0 || size.width < 10) return;
          const padL = 44;
          const padR = 8;
          const padT = 8;
          const padB = 18;
          const plotW = size.width - padL - padR;
          const plotH = size.height - padT - padB;
          let min = Infinity;
          let max = -Infinity;
          for (const c of data) {
            min = Math.min(min, c.low);
            max = Math.max(max, c.high);
          }
          const span = max - min || 1;
          const y = (v: number) => padT + (1 - (v - min) / span) * plotH;
          cx.clearRect(0, 0, size.width, size.height);
          cx.font = "10px monospace";
          cx.textAlign = "left";
          for (let i = 0; i <= 3; i++) {
            const v = min + (span * i) / 3;
            const yy = y(v);
            cx.strokeStyle = token("border");
            cx.lineWidth = 1;
            cx.beginPath();
            cx.moveTo(padL, yy);
            cx.lineTo(size.width - padR, yy);
            cx.stroke();
            cx.fillStyle = token("muted-foreground");
            cx.fillText(v.toFixed(2), 2, yy + 3);
          }
          const step = plotW / data.length;
          const bodyW = Math.max(3, step * 0.62);
          data.forEach((c, i) => {
            const x = padL + step * i + step / 2;
            const color = c.close >= c.open ? UP : DOWN;
            cx.strokeStyle = color;
            cx.lineWidth = 1.5;
            cx.beginPath();
            cx.moveTo(x, y(c.high));
            cx.lineTo(x, y(c.low));
            cx.stroke();
            cx.fillStyle = color;
            const top = y(Math.max(c.open, c.close));
            const bottom = y(Math.min(c.open, c.close));
            cx.fillRect(x - bodyW / 2, top, bodyW, Math.max(1.5, bottom - top));
          });
          cx.fillStyle = token("muted-foreground");
          data.forEach((c, i) => {
            if (i % Math.ceil(data.length / 5 || 1) === 0) {
              cx.fillText(c.time, padL + step * i, size.height - 4);
            }
          });
        }}
      />
    </ChartFrame>
  );
}
