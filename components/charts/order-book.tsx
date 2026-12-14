import { Text, View } from "nsh";
import { ChartFrame } from "./shared";
import { cn } from "../../lib/utils";

export interface OrderBookLevel {
  price: number;
  size: number;
}

export interface OrderBookProps {
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  lastPrice?: number;
  baseSymbol?: string;
  quoteSymbol?: string;
  formatPrice?: (n: number) => string;
  formatSize?: (n: number) => string;
  title?: string;
  accessibilityLabel?: string;
  className?: string;
}

function Side(props: {
  levels: OrderBookLevel[];
  side: "bid" | "ask";
  formatPrice: (n: number) => string;
  formatSize: (n: number) => string;
  reverse?: boolean;
}) {
  const rows = props.reverse ? [...props.levels].reverse() : props.levels;
  let cumulative = 0;
  const withTotal = rows.map((level) => {
    cumulative += level.size;
    return { ...level, total: cumulative };
  });
  const maxTotal = Math.max(1, cumulative);
  const ordered = props.reverse ? withTotal : withTotal;
  return (
    <View class="gap-0.5">
      <Each of={ordered} key={(level, index) => `${level.price}-${index}`}>
        {(level) => {
          const item = level();
          return (
            <View class="relative h-6 justify-center overflow-hidden rounded-md">
              <View
                style={{ width: `${(item.total / maxTotal) * 100}%` }}
                class={cn(
                  "absolute inset-y-0 right-0",
                  props.side === "bid" ? "bg-success/15" : "bg-destructive/15",
                )}
              />
              <View class="relative flex-row items-center justify-between px-2">
                <Text
                  class={cn(
                    "font-mono text-xs tabular-nums",
                    props.side === "bid" ? "text-success" : "text-destructive",
                  )}
                >
                  {props.formatPrice(item.price)}
                </Text>
                <Text class="font-mono text-xs tabular-nums text-foreground">{props.formatSize(item.size)}</Text>
                <Text class="font-mono text-xs tabular-nums text-muted-foreground">{props.formatSize(item.total)}</Text>
              </View>
            </View>
          );
        }}
      </Each>
    </View>
  );
}

/**
 * be-ui's OrderBook on NSH: asks stacked above the spread, bids below,
 * cumulative depth shading behind each level — the classic ladder.
 */
export function OrderBook(props: OrderBookProps) {
  const formatPrice = props.formatPrice ?? ((n: number) => n.toFixed(2));
  const formatSize = props.formatSize ?? ((n: number) => `${n}`);
  const bestAsk = props.asks[props.asks.length - 1]?.price;
  const bestBid = props.bids[0]?.price;
  const spread = bestAsk !== undefined && bestBid !== undefined ? bestAsk - bestBid : undefined;
  return (
    <ChartFrame title={props.title} accessibilityLabel={props.accessibilityLabel ?? "Order book"}>
      <View class={cn("w-full gap-1 rounded-2xl border border-border bg-card p-3", props.className)}>
        <View class="flex-row items-center justify-between px-2 pb-1">
          <Text class="text-[11px] font-medium tracking-wide text-muted-foreground">Price</Text>
          <Text class="text-[11px] font-medium tracking-wide text-muted-foreground">
            {`Size (${props.baseSymbol ?? ""})`.trim()}
          </Text>
          <Text class="text-[11px] font-medium tracking-wide text-muted-foreground">Total</Text>
        </View>
        <Side levels={props.asks} side="ask" reverse formatPrice={formatPrice} formatSize={formatSize} />
        <View class="flex-row items-center justify-between px-2 py-1.5">
          <Text class="font-mono text-sm font-semibold tabular-nums text-foreground">
            {props.lastPrice !== undefined ? formatPrice(props.lastPrice) : "—"}
          </Text>
          <Text class="text-xs tabular-nums text-muted-foreground">
            {spread !== undefined ? `Spread ${formatPrice(spread)}` : ""}
          </Text>
        </View>
        <Side levels={props.bids} side="bid" formatPrice={formatPrice} formatSize={formatSize} />
      </View>
    </ChartFrame>
  );
}
