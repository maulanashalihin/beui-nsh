import { Canvas, signal, Text, View } from "nsh";
import { Button } from "../motion/button";
import { formatMultiplier } from "./format";
import { cn } from "../../lib/utils";

export type CrashVariant = "curve" | "plane" | "balloon" | "tower";

export interface CrashProps {
  variant?: CrashVariant;
  /** Bet size for the payout readout. Default: 1 */
  bet?: number;
  /**
   * Decides this round's crash point (server rounds do this). Default:
   * a house-edge draw, 1.01×..50×.
   */
  bustPoint?: number;
  onCashout?: (multiplier: number, payout: number) => void;
  onCrash?: (multiplier: number) => void;
  className?: string;
}

const bustDraw = (): number =>
  Math.min(50, Math.max(1.01, Math.floor((0.99 / (1 - Math.random())) * 100) / 100));

const GLYPH: Record<CrashVariant, string> = {
  curve: "↗",
  plane: "✈",
  balloon: "🎈",
  tower: "🏰",
};

/**
 * be-ui's Crash on NSH: the multiplier climbs an exponential curve on a
 * Canvas (plane/balloon tower variants ride it as glyphs) until the
 * bust point; cash out before it lands to bank bet × multiplier.
 */
export function Crash(props: CrashProps) {
  const phase = signal<"idle" | "running" | "crashed" | "cashed">("idle");
  const mult = signal(1);
  const trail = signal<{ t: number; m: number }[]>([]);
  const history = signal<number[]>([]);
  const bet = props.bet ?? 1;
  let timer: number | undefined;
  let bust = 1;

  const start = () => {
    bust = props.bustPoint ?? bustDraw();
    phase.set("running");
    mult.set(1);
    trail.set([{ t: 0, m: 1 }]);
    const started = Date.now();
    if (timer !== undefined) clearInterval(timer);
    timer = setInterval(() => {
      const t = (Date.now() - started) / 1000;
      const m = Math.exp(0.14 * t);
      if (m >= bust) {
        mult.set(bust);
        trail.update((list) => [...list, { t, m: bust }]);
        phase.set("crashed");
        history.update((list) => [bust, ...list].slice(0, 8));
        props.onCrash?.(bust);
        if (timer !== undefined) clearInterval(timer);
        return;
      }
      mult.set(m);
      trail.update((list) => [...list.slice(-220), { t, m }]);
    }, 24);
  };

  const cashout = () => {
    if (phase() !== "running") return;
    if (timer !== undefined) clearInterval(timer);
    phase.set("cashed");
    const m = mult();
    history.update((list) => [m, ...list].slice(0, 8));
    props.onCashout?.(m, bet * m);
  };

  const glyph = GLYPH[props.variant ?? "curve"];
  return (
    <View class={cn("w-full max-w-96 gap-2.5", props.className)}>
      <View class="relative overflow-hidden rounded-3xl border border-border bg-card">
        <Canvas
          style={{ height: 180, width: "100%" }}
          draw={(cx, size) => {
            const points = trail();
            cx.clearRect(0, 0, size.width, size.height);
            if (points.length < 2) return;
            const maxT = Math.max(4, points[points.length - 1].t);
            const maxM = Math.max(2, Math.log(points[points.length - 1].m) * 1.15);
            const x = (t: number) => 44 + (t / maxT) * (size.width - 56);
            const y = (m: number) => size.height - 16 - (Math.log(m) / maxM) * (size.height - 36);
            cx.strokeStyle = phase() === "crashed" ? "#d8453d" : "#17a8c2";
            cx.lineWidth = 2.5;
            cx.beginPath();
            points.forEach((p, i) => {
              if (i === 0) cx.moveTo(x(p.t), y(p.m));
              else cx.lineTo(x(p.t), y(p.m));
            });
            cx.stroke();
            const head = points[points.length - 1];
            cx.font = "20px sans-serif";
            cx.fillText(glyph, x(head.t) - 10, y(head.m) - 6);
          }}
        />
        <View class="absolute top-3 left-0 right-0 items-center">
          <Text
            class={cn(
              "font-mono text-3xl font-semibold tabular-nums",
              phase() === "crashed" ? "text-destructive" : "text-foreground",
            )}
          >
            {formatMultiplier(phase() === "idle" ? 1 : mult())}
          </Text>
          <Text class="text-xs text-muted-foreground">
            {phase() === "crashed"
              ? `Crashed at ${formatMultiplier(bust)}`
              : phase() === "cashed"
                ? `Cashed out +${(bet * (mult() - 1)).toFixed(2)}`
                : phase() === "running"
                  ? `Cash out ${(bet * mult()).toFixed(2)}`
                  : "Place your bet"}
          </Text>
        </View>
      </View>
      <View class="flex-row gap-2">
        <If when={phase() !== "running"}>
          <Button onPress={start} className="flex-1">
            <Text>{phase() === "idle" ? "Bet" : "Bet again"}</Text>
          </Button>
        </If>
        <If when={phase() === "running"}>
          <Button onPress={cashout} className="flex-1">
            <Text>{`Cash out ${(bet * mult()).toFixed(2)}`}</Text>
          </Button>
        </If>
      </View>
      <View class="flex-row flex-wrap gap-1.5">
        <Each of={history()} key={(h, i) => `${h}-${i}`}>
          {(h) => (
            <View
              class={cn(
                "rounded-full px-2 py-0.5",
                h() >= 2 ? "bg-success/15" : "bg-destructive/15",
              )}
            >
              <Text
                class={cn(
                  "font-mono text-[11px] tabular-nums",
                  h() >= 2 ? "text-success" : "text-destructive",
                )}
              >
                {formatMultiplier(h())}
              </Text>
            </View>
          )}
        </Each>
      </View>
    </View>
  );
}
