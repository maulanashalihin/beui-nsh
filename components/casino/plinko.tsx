import { Canvas, signal, Text, View } from "nsh";
import { Button } from "../motion/button";
import { formatMultiplier } from "./format";
import { cn } from "../../lib/utils";

export interface PlinkoProps {
  /** Rows of pegs. Default: 10 */
  rows?: number;
  /** Called with the slot index and its multiplier when a ball lands. */
  onLand?: (slot: number, value: number) => void;
  bet?: number;
  className?: string;
}

/** Slot multipliers from binomial odds at a 1% house edge (be-ui's math). */
export function plinkoSlots(rows: number): number[] {
  const slots: number[] = [];
  const choose = (n: number, k: number): number => {
    let r = 1;
    for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1);
    return r;
  };
  for (let k = 0; k <= rows; k++) {
    const p = choose(rows, k) / 2 ** rows;
    slots.push(Math.floor((0.99 / p) * 100) / 100);
  }
  return slots;
}

interface Ball {
  /** Peg-row x positions (slot centers at each row depth). */
  path: number[];
  /** 0..1 progress through the path. */
  t: number;
}

/**
 * be-ui's Plinko on NSH: drop a ball down a Canvas peg field — each peg
 * row deflects it, binomial odds pay the bin it lands in.
 */
export function Plinko(props: PlinkoProps) {
  const rows = Math.max(4, Math.min(16, Math.round(props.rows ?? 10)));
  const slots = plinkoSlots(rows);
  const bet = props.bet ?? 1;
  const balls = signal<Ball[]>([]);
  const lastWin = signal<string>("");

  const drop = () => {
    const path: number[] = [rows / 2];
    let pos = rows / 2;
    for (let r = 0; r < rows; r++) {
      pos += Math.random() < 0.5 ? -0.5 : 0.5;
      path.push(pos);
    }
    const ball: Ball = { path, t: 0 };
    balls.update((list) => [...list.slice(-5), ball]);
    const id = setInterval(() => {
      ball.t += 0.035;
      if (ball.t >= 1) {
        clearInterval(id);
        balls.update((list) => list.filter((b) => b !== ball));
        const slot = Math.max(0, Math.min(rows, Math.round(ball.path[ball.path.length - 1])));
        const value = slots[slot];
        lastWin.set(`+${(bet * value).toFixed(2)} (${formatMultiplier(value)})`);
        props.onLand?.(slot, value);
        return;
      }
      balls.set([...balls().filter((b) => b === ball || b.t < 1)]);
    }, 16);
  };

  return (
    <View class={cn("w-full max-w-96 items-center gap-2.5", props.className)}>
      <Canvas
        style={{ height: 380, width: "100%" }}
        accessibilityLabel="Plinko board"
        draw={(cx, size) => {
          cx.clearRect(0, 0, size.width, size.height);
          const cxCenter = size.width / 2;
          const top = 26;
          const rowGap = (size.height - 110) / rows;
          const slotW = Math.min(44, (size.width - 32) / (rows + 1));
          const xAt = (pos: number) => cxCenter + (pos - rows / 2) * slotW;
          // Pegs
          cx.fillStyle = "#a3a3a3";
          for (let r = 0; r < rows; r++) {
            const y = top + r * rowGap + rowGap / 2;
            const offset = r % 2 === 0 ? 0 : 0.5;
            for (let i = 0; i <= r; i++) {
              const x = xAt(i - r / 2 + offset);
              cx.beginPath();
              cx.arc(x, y, 3, 0, Math.PI * 2);
              cx.fill();
            }
          }
          // Bins
          const binY = top + rows * rowGap + 6;
          slots.forEach((value, i) => {
            const x = xAt(i) - slotW / 2 + 1;
            const hot = value >= 10;
            cx.fillStyle = hot ? "#d8453d" : value >= 2 ? "#d9a521" : "#2fae6e";
            cx.beginPath();
            cx.roundRect(x, binY, slotW - 2, 18, 5);
            cx.fill();
            cx.fillStyle = "#ffffff";
            cx.font = "9px monospace";
            cx.textAlign = "center";
            cx.fillText(value >= 100 ? `${Math.round(value)}` : value.toFixed(value >= 10 ? 0 : 1), x + (slotW - 2) / 2, binY + 13);
          });
          // Balls
          for (const ball of balls()) {
            const segment = Math.min(rows - 0.001, ball.t * rows);
            const r = Math.floor(segment);
            const frac = segment - r;
            const pos = ball.path[r] + (ball.path[r + 1] - ball.path[r]) * frac;
            const x = xAt(pos);
            const y = top + segment * rowGap + 4;
            cx.fillStyle = "#17a8c2";
            cx.beginPath();
            cx.arc(x, y, 7, 0, Math.PI * 2);
            cx.fill();
            cx.fillStyle = "#ffffff";
            cx.beginPath();
            cx.arc(x - 2, y - 2, 2.2, 0, Math.PI * 2);
            cx.fill();
          }
          cx.textAlign = "left";
        }}
      />
      <View class="flex-row items-center gap-3">
        <Button size="sm" onPress={drop}>
          <Text>Drop ball</Text>
        </Button>
        <Text class="font-mono text-xs tabular-nums text-muted-foreground">{lastWin()}</Text>
      </View>
    </View>
  );
}
