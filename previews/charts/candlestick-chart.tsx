import { View } from "nsh";
import { CandlestickChart, type Candle } from "../../components/charts/candlestick-chart";

const DATA: Candle[] = Array.from({ length: 16 }, (_, i) => {
  const open = 100 + Math.sin(i * 0.9) * 8 + i * 0.7;
  const close = open + Math.cos(i * 1.3) * 6;
  return {
    time: `${i + 1}`,
    open,
    close,
    high: Math.max(open, close) + 3 + (i % 3),
    low: Math.min(open, close) - 3 - (i % 2),
  };
});

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <CandlestickChart title="ACME / day" data={DATA} />
    </View>
  );
}
