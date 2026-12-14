import { LayoutAnimation, signal, Text, View } from "nsh";
import { Input as BaseInput } from "nsh/base";
import { Button } from "../motion/button";
import { Select } from "../motion/select";
import { cn } from "../../lib/utils";

export interface SwapToken {
  id: string;
  symbol: string;
  name: string;
  /** USD price for the quote. */
  price: number;
  balance?: number;
}

export interface SwapWidgetProps {
  tokens: SwapToken[];
  defaultFromId?: string;
  defaultToId?: string;
  onSwap?: (from: SwapToken, to: SwapToken, amount: number, received: number) => void;
  className?: string;
}

const fmt = (n: number): string =>
  n >= 1000 ? n.toLocaleString("en-US", { maximumFractionDigits: 2 }) : n.toFixed(n >= 1 ? 2 : 6);

/**
 * be-ui's multi-chain Swap block on NSH: from/to token panels with live
 * quotes, a flip button that springs the pair around, and a review →
 * swapped settle. Balances are display-only until a wallet hooks in.
 */
export function SwapWidget(props: SwapWidgetProps) {
  const fromId = signal(props.defaultFromId ?? props.tokens[0]?.id ?? "");
  const toId = signal(props.defaultToId ?? props.tokens[1]?.id ?? props.tokens[0]?.id ?? "");
  const amount = signal("");
  const phase = signal<"idle" | "swapping" | "done">("idle");

  const from = () => props.tokens.find((t) => t.id === fromId()) ?? props.tokens[0];
  const to = () => props.tokens.find((t) => t.id === toId()) ?? props.tokens[1] ?? props.tokens[0];
  const parsed = () => {
    const n = Number.parseFloat(amount());
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  const received = () => {
    const f = from();
    const t = to();
    if (!f || !t) return 0;
    return (parsed() * f.price) / t.price;
  };
  const flip = () => {
    LayoutAnimation.configureNext({ duration: 360, update: { type: "spring", stiffness: 380, damping: 30 } });
    const a = fromId();
    fromId.set(toId());
    toId.set(a);
    amount.set("");
  };
  const swap = () => {
    if (parsed() <= 0 || phase() !== "idle") return;
    phase.set("swapping");
    setTimeout(() => {
      props.onSwap?.(from(), to(), parsed(), received());
      phase.set("done");
      setTimeout(() => phase.set("idle"), 1600);
    }, 800);
  };

  const panel = (which: "from" | "to") => {
    const token = which === "from" ? from() : to();
    return (
      <View class="gap-2 rounded-3xl border border-border bg-card p-4">
        <View class="flex-row items-center justify-between">
          <Text class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {which === "from" ? "You pay" : "You receive"}
          </Text>
          <Text class="text-xs text-muted-foreground">
            {token?.balance !== undefined ? `Bal ${token.balance}` : ""}
          </Text>
        </View>
        <View class="flex-row items-center gap-2">
          {which === "from" ? (
            <BaseInput
              value={amount()}
              onChange={({ value }) => amount.set(value)}
              placeholder="0.0"
              keyboardType="decimal-pad"
              accessibilityLabel="Amount to swap"
              class="min-w-0 flex-1 bg-transparent font-mono text-2xl text-foreground placeholder:text-muted-foreground/60"
            />
          ) : (
            <Text class="min-w-0 flex-1 font-mono text-2xl tabular-nums text-foreground">
              {parsed() > 0 ? fmt(received()) : "0.0"}
            </Text>
          )}
          <Select
            value={token?.id ?? null}
            onChange={(v) => {
              if (!v) return;
              if (which === "from") fromId.set(v);
              else toId.set(v);
            }}
            accessibilityLabel={which === "from" ? "Token to pay" : "Token to receive"}
            items={props.tokens.map((t) => ({ value: t.id, label: t.symbol }))}
          />
        </View>
        <Text class="text-xs text-muted-foreground">
          {token ? `${token.name} · $${fmt(token.price)}` : ""}
        </Text>
      </View>
    );
  };

  return (
    <View class={cn("w-full max-w-96 gap-2", props.className)}>
      {panel("from")}
      <View class="relative z-10 -my-4 items-center">
        <View
          role="button"
          accessibilityLabel="Flip tokens"
          onPress={flip}
          class="size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background shadow-md active:bg-muted"
        >
          <Text class="text-base text-foreground">{"⇅"}</Text>
        </View>
      </View>
      {panel("to")}
      <If when={parsed() > 0 && from() && to()}>
        <Text class="px-1 text-xs tabular-nums text-muted-foreground">
          {`1 ${from()?.symbol} ≈ ${fmt(from()!.price / to()!.price)} ${to()?.symbol}`}
        </Text>
      </If>
      <Button
        onPress={swap}
        busy={phase() === "swapping"}
        disabled={parsed() <= 0 || phase() === "swapping"}
        className="w-full"
      >
        <Text>
          {phase() === "done"
            ? "✓ Swapped"
            : phase() === "swapping"
              ? "Swapping…"
              : parsed() <= 0
                ? "Enter an amount"
                : `Swap ${from()?.symbol} → ${to()?.symbol}`}
        </Text>
      </Button>
    </View>
  );
}

export const MultiChainSwap = SwapWidget;
