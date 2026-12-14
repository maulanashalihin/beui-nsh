import { View } from "nsh";
import { LiquidityHeatmap } from "../../components/charts/liquidity-heatmap";

const DATA: number[][] = Array.from({ length: 14 }, (_, r) =>
  Array.from({ length: 30 }, (_, c) => {
    const pocket = (cr: number, cc: number) => Math.exp(-(((r - cr) ** 2) / 6 + ((c - cc) ** 2) / 14));
    return Math.round(100 * (0.12 + pocket(4, 9) + pocket(9, 20) * 0.8 + pocket(6, 16) * 0.5));
  }),
);

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <LiquidityHeatmap
        title="Resting liquidity"
        data={DATA}
        priceLabels={DATA.map((_, r) => `${106 - r}`)}
      />
    </View>
  );
}
