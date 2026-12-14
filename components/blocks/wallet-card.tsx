import { Text, View } from "nsh";
import { Sparkline } from "../charts/sparkline";
import { Button } from "../motion/button";
import { formatAmount } from "../casino/format";
import { cn } from "../../lib/utils";

export interface WalletAsset {
  symbol: string;
  name: string;
  value: number;
  /** Percent change, e.g. 2.4 = +2.4%. */
  change?: number;
  spark?: number[];
}

export interface WalletCardProps {
  balance?: number;
  assets?: WalletAsset[];
  currency?: string;
  onDeposit?: () => void;
  onWithdraw?: () => void;
  className?: string;
}

const DEFAULT_ASSETS: WalletAsset[] = [
  { symbol: "ACME", name: "Acme Corp", value: 8420, change: 2.4, spark: [3, 5, 4, 7, 6, 9, 8, 11] },
  { symbol: "GLD", name: "Gold Trust", value: 2110, change: -0.8, spark: [8, 7, 8, 6, 7, 5, 6, 5] },
  { symbol: "CASH", name: "USD Cash", value: 1240, change: 0, spark: [5, 5, 5, 5, 5, 5, 5, 5] },
];

/**
 * be-ui's WalletCard block on NSH: balance header with trend sparkline,
 * asset rows with sparklines and signed change, deposit/withdraw actions.
 */
export function WalletCard(props: WalletCardProps) {
  const assets = props.assets ?? DEFAULT_ASSETS;
  const total = props.balance ?? assets.reduce((sum, a) => sum + a.value, 0);
  const currency = props.currency ?? "$";
  const trend = assets[0]?.spark ?? [1, 2, 3, 4, 5];
  return (
    <View class={cn("w-full max-w-96 gap-3 rounded-3xl border border-border bg-card p-4", props.className)}>
      <View class="flex-row items-start justify-between">
        <View class="gap-0.5">
          <Text class="text-xs text-muted-foreground">Total balance</Text>
          <Text class="text-2xl font-semibold tracking-tight tabular-nums text-foreground">
            {formatAmount(total, currency)}
          </Text>
        </View>
        <Sparkline data={trend} height={36} width={110} fill />
      </View>
      <View class="gap-1">
        <Each of={assets} key={(asset) => asset.symbol}>
          {(asset) => {
            const item = asset();
            const up = (item.change ?? 0) >= 0;
            return (
              <View class="flex-row items-center gap-3 rounded-2xl px-2 py-2 hover:bg-muted">
                <View class="size-9 items-center justify-center rounded-full bg-muted">
                  <Text class="font-mono text-[10px] font-semibold text-foreground">
                    {item.symbol.slice(0, 2)}
                  </Text>
                </View>
                <View class="flex-1 gap-0.5">
                  <Text class="text-sm font-medium text-foreground">{item.symbol}</Text>
                  <Text class="text-xs text-muted-foreground">{item.name}</Text>
                </View>
                <Sparkline data={item.spark ?? [1, 2, 1, 2]} height={24} width={56} />
                <View class="items-end gap-0.5">
                  <Text class="text-sm tabular-nums text-foreground">{formatAmount(item.value, currency)}</Text>
                  {item.change !== undefined ? (
                    <Text class={cn("text-[11px] tabular-nums", up ? "text-success" : "text-destructive")}>
                      {`${up ? "+" : ""}${item.change.toFixed(1)}%`}
                    </Text>
                  ) : null}
                </View>
              </View>
            );
          }}
        </Each>
      </View>
      <View class="flex-row gap-2 pt-1">
        <Button size="sm" variant="secondary" onPress={props.onWithdraw} className="flex-1">
          <Text>Withdraw</Text>
        </Button>
        <Button size="sm" onPress={props.onDeposit} className="flex-1">
          <Text>Deposit</Text>
        </Button>
      </View>
    </View>
  );
}
