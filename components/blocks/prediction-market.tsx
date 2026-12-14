import { signal, Text, View } from "nsh";
import { Button } from "../motion/button";
import { floor2, formatAmount } from "../casino/format";
import { cn } from "../../lib/utils";

export interface PredictionOutcome {
  id: string;
  label: string;
  /** Price in cents, 1..99. */
  price: number;
}

export interface PredictionPosition {
  outcomeId: string;
  amount: number;
  shares: number;
}

export interface PredictionMarketProps {
  question: string;
  outcomes: PredictionOutcome[];
  /** Selected outcome id (controlled). */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  balance?: number;
  currency?: string;
  onTrade?: (position: PredictionPosition) => void;
  className?: string;
}

/**
 * be-ui's PredictionMarket block on NSH: outcome buttons priced in cents,
 * a probability bar, quick amounts, and a Buy that books a position
 * against the balance.
 */
export function PredictionMarket(props: PredictionMarketProps) {
  const selected = signal(props.defaultValue ?? props.value ?? props.outcomes[0]?.id ?? "");
  const amount = signal(10);
  const balance = signal(props.balance ?? 1000);
  const everControlled = props.value !== undefined;
  const chosenId = () => (everControlled ? props.value : selected());
  const chosen = () => props.outcomes.find((o) => o.id === chosenId()) ?? props.outcomes[0];
  const shares = () => {
    const o = chosen();
    return o ? floor2(amount() / (o.price / 100)) : 0;
  };
  const pick = (id: string) => {
    selected.set(id);
    props.onValueChange?.(id);
  };
  const buy = () => {
    const o = chosen();
    if (!o || amount() > balance()) return;
    balance.set(floor2(balance() - amount()));
    props.onTrade?.({ outcomeId: o.id, amount: amount(), shares: shares() });
  };
  return (
    <View class={cn("w-full max-w-96 gap-3 rounded-3xl border border-border bg-card p-4", props.className)}>
      <Text class="text-base font-medium text-foreground">{props.question}</Text>
      <View class="h-2.5 flex-row overflow-hidden rounded-full bg-muted">
        <Each of={props.outcomes} key={(o) => o.id}>
          {(o, index) => (
            <View
              style={{ width: `${o().price}%` }}
              class={cn("h-full", index() === 0 ? "bg-accent" : "bg-border-strong")}
            />
          )}
        </Each>
      </View>
      <View class="flex-row gap-2">
        <Each of={props.outcomes} key={(o) => o.id}>
          {(o) => {
            const item = o();
            const active = () => chosenId() === item.id;
            return (
              <View
                role="button"
                accessibilityLabel={`${item.label} at ${item.price} cents`}
                onPress={() => pick(item.id)}
                class={cn(
                  "flex-1 cursor-pointer flex-row items-center justify-between rounded-full border px-3.5 py-2.5 transition-colors",
                  active()
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:bg-muted",
                )}
              >
                <Text class={cn("text-sm font-medium", active() ? "text-primary-foreground" : "text-foreground")}>
                  {item.label}
                </Text>
                <Text class={cn("font-mono text-sm tabular-nums", active() ? "text-primary-foreground" : "text-muted-foreground")}>
                  {`${item.price}¢`}
                </Text>
              </View>
            );
          }}
        </Each>
      </View>
      <View class="flex-row items-center gap-1.5">
        <Each of={[5, 10, 25, 100]} key={(n) => `${n}`}>
          {(n) => (
            <View
              role="button"
              accessibilityLabel={`Bet ${n()}`}
              onPress={() => amount.set(n())}
              class={cn(
                "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-xs tabular-nums",
                amount() === n()
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground active:bg-muted",
              )}
            >
              <Text class="font-mono text-xs tabular-nums">{`$${n()}`}</Text>
            </View>
          )}
        </Each>
        <Text class="flex-1 text-right text-xs tabular-nums text-muted-foreground">
          {`Balance ${formatAmount(balance(), props.currency ?? "$")}`}
        </Text>
      </View>
      <Button onPress={buy} disabled={amount() > balance()} className="w-full">
        <Text>{chosen() ? `Buy ${shares().toFixed(1)} shares · ${chosen()?.label}` : "Buy"}</Text>
      </Button>
    </View>
  );
}
