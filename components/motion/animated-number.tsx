import { effect, reduceMotion, signal, Text } from "nsh";
import { EASE_OUT } from "../../lib/ease";
import { cn } from "../../lib/utils";

export interface AnimatedNumberProps {
  /** Number to count to. Changes count from the last shown value. */
  value: number;
  /** Length of each count, in seconds. Default: 1.2 */
  duration?: number;
  /** Formats each frame's number. Default: rounded, grouped integer. */
  format?: (n: number) => string;
  className?: string;
}

/** y of cubic-bezier(x1,y1,x2,y2) at x: bisection on the curve's x. */
function bezierY(x: number, curve: readonly [number, number, number, number]): number {
  const [x1, y1, x2, y2] = curve;
  const sample = (t: number, a: number, b: number) =>
    3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
  let lo = 0;
  let hi = 1;
  let t = x;
  for (let i = 0; i < 24; i++) {
    t = (lo + hi) / 2;
    if (sample(t, x1, x2) < x) lo = t;
    else hi = t;
  }
  return Math.min(1, Math.max(0, sample(t, y1, y2)));
}

const group = (n: number): string => {
  const rounded = Math.round(n).toString();
  return rounded.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

/**
 * be-ui's AnimatedNumber on NSH. Text is JS-rendered, so no native animated
 * value can drive it directly; a 16ms timer steps a signal along EASE_OUT
 * (the same curve the web animates with). `startOnView` has no native
 * equivalent in a page that mounts on screen; the count starts on mount
 * and whenever `value` changes. Reduced motion shows the value at once.
 */
export function AnimatedNumber(props: AnimatedNumberProps) {
  const display = signal(0);
  let last = 0;
  const format = props.format ?? group;
  const reduced = reduceMotion();

  effect(() => {
    const target = props.value;
    const durationMs = (props.duration ?? 1.2) * 1000;
    if (reduced || durationMs <= 0) {
      last = target;
      display.set(target);
      return undefined;
    }
    const from = last;
    last = target;
    const started = Date.now();
    const id = setInterval(() => {
      const t = Math.min(1, (Date.now() - started) / durationMs);
      display.set(from + (target - from) * bezierY(t, EASE_OUT));
      if (t >= 1) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  });

  return <Text class={cn("tabular-nums text-foreground", props.className)}>{format(display())}</Text>;
}
