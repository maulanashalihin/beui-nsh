import { createAnimatedValue, Easing, signal, Text, View } from "nsh";
import { Button } from "../motion/button";
import { Select } from "../motion/select";
import { controlled } from "../../lib/controlled";
import { formatAmount, formatMultiplier, floor2 } from "./format";
import { cn } from "../../lib/utils";

export interface SlideGameProps {
  target?: number;
  defaultTarget?: number;
  onTargetChange?: (target: number) => void;
  bet?: number;
  defaultBet?: number;
  onBetChange?: (bet: number) => void;
  currency?: string;
  /** Decides each round's result (server rounds do this). Default: house-edge draw. */
  getResult?: () => number;
  /** Called when the reel stops: result, target, bet. Win when result ≥ target. */
  onResult?: (result: number, target: number, bet: number) => void;
  /** Slide length in seconds. Default: 4 */
  duration?: number;
  className?: string;
}

/** A result from one uniform draw: P(result ≥ m) = 0.99 / m (be-ui's math). */
export function slideResult(random: () => number = Math.random, houseEdge = 0.01): number {
  const edge = Math.min(Math.max(houseEdge, 0), 1);
  return Math.min(1_000_000, Math.max(1, Math.floor((100 * (1 - edge)) / (1 - random())) / 100));
}

const TARGETS = [1.5, 2, 3, 5, 10, 25, 100];
const CARD_W = 96;
const CARD_GAP = 8;
const STRIP_CARDS = 28;

type Phase = "idle" | "sliding" | "settled";

/**
 * be-ui's Slide game on NSH: a reel of multiplier cards races past the
 * center tabs, decelerating through the last cards into the result —
 * at or above the target wins bet × target.
 */
export function SlideGame(props: SlideGameProps) {
  const targetState = controlled(() => props.target, props.defaultTarget ?? 2, props.onTargetChange);
  const betState = controlled(() => props.bet, props.defaultBet ?? 1, props.onBetChange);
  const currency = props.currency ?? "$";
  const phase = signal<Phase>("idle");
  const strip = signal<number[]>([2, 1.5, 3, 2]);
  const outcome = signal<{ result: number; win: boolean } | null>(null);
  const slide = createAnimatedValue(0);
  const viewportW = signal(340);

  const play = () => {
    if (phase() === "sliding") return;
    const result = props.getResult ? Math.max(1, floor2(props.getResult())) : slideResult();
    const cards = Array.from({ length: STRIP_CARDS }, () => slideResult());
    cards[STRIP_CARDS - 1] = result;
    strip.set(cards);
    outcome.set(null);
    phase.set("sliding");
    const travel = (STRIP_CARDS - 1) * (CARD_W + CARD_GAP) - viewportW() / 2 + CARD_W / 2;
    slide.set(0);
    void slide
      .timing(-travel, { duration: (props.duration ?? 4) * 1000, easing: Easing.out(Easing.cubic) })
      .then(() => {
        const win = result >= targetState.get();
        outcome.set({ result, win });
        phase.set("settled");
        props.onResult?.(result, targetState.get(), betState.get());
      });
  };

  const target = () => targetState.get();
  const bet = () => betState.get();
  const chance = () => Math.round((0.99 / target()) * 1000) / 10;

  return (
    <View class={cn("w-full max-w-md gap-3", props.className)}>
      <View
        onLayout={({ bounds }) => viewportW.set(bounds.size.width)}
        class="relative h-28 overflow-hidden rounded-3xl border border-border bg-card"
      >
        <View
          style={{ transform: [{ translateX: slide }], gap: CARD_GAP }}
          class="absolute inset-y-0 flex-row items-center pl-3"
        >
          <Each of={strip()} key={(card, i) => `${card}-${i}`}>
            {(card) => (
              <View
                style={{ width: CARD_W, height: 64 }}
                class={cn(
                  "items-center justify-center rounded-2xl border",
                  card() >= target() && phase() === "settled"
                    ? "border-success bg-success/15"
                    : "border-border bg-background",
                )}
              >
                <Text class="font-mono text-base font-semibold tabular-nums text-foreground">
                  {formatMultiplier(card())}
                </Text>
              </View>
            )}
          </Each>
        </View>
        <View class="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-px bg-primary" />
        <View class="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2">
          <View class="border-x-8 border-t-8 border-transparent border-t-primary" />
        </View>
        <View class="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2">
          <View class="border-x-8 border-b-8 border-transparent border-b-primary" />
        </View>
      </View>
      <View class="flex-row flex-wrap items-center gap-2">
        <Select
          value={`${target()}`}
          onChange={(v) => {
            if (v) targetState.set(Number(v));
          }}
          accessibilityLabel="Target multiplier"
          items={TARGETS.map((t) => ({ value: `${t}`, label: formatMultiplier(t) }))}
        />
        <View class="flex-row items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
          <Text
            role="button"
            accessibilityLabel="Halve bet"
            onPress={() => betState.set(Math.max(0.01, floor2(bet() / 2)))}
            class="cursor-pointer px-1 text-sm text-muted-foreground active:text-foreground"
          >
            {"½×"}
          </Text>
          <Text class="font-mono text-sm tabular-nums text-foreground">
            {formatAmount(bet(), currency)}
          </Text>
          <Text
            role="button"
            accessibilityLabel="Double bet"
            onPress={() => betState.set(floor2(bet() * 2))}
            class="cursor-pointer px-1 text-sm text-muted-foreground active:text-foreground"
          >
            {"2×"}
          </Text>
        </View>
        <Text class="text-xs tabular-nums text-muted-foreground">{`${chance()}% to win`}</Text>
      </View>
      <If when={outcome() !== null}>
        <Text
          class={cn(
            "text-center text-sm font-medium",
            outcome()?.win ? "text-success" : "text-destructive",
          )}
        >
          {outcome()?.win
            ? `Won ${formatAmount(bet() * (target() - 1), currency)} profit at ${formatMultiplier(outcome()?.result ?? 1)}`
            : `Landed ${formatMultiplier(outcome()?.result ?? 1)} — below ${formatMultiplier(target())}`}
        </Text>
      </If>
      <Button onPress={play} disabled={phase() === "sliding"} className="w-full">
        <Text>{phase() === "sliding" ? "Sliding…" : "Slide"}</Text>
      </Button>
    </View>
  );
}
