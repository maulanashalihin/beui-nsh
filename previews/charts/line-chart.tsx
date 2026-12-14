import { View } from "nsh";
import { LineChart } from "../../components/charts/line-chart";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <LineChart
        title="Weekly revenue"
        series={[
          { label: "2026", color: "", data: [0, 1, 2, 3, 4, 5, 6, 7].map((x) => ({ x, y: 20 + x * 6 + Math.sin(x) * 4 })) },
          { label: "2025", color: "", data: [0, 1, 2, 3, 4, 5, 6, 7].map((x) => ({ x, y: 14 + x * 3 })) },
        ]}
      />
    </View>
  );
}
