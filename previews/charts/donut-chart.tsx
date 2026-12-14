import { View } from "nsh";
import { DonutChart } from "../../components/charts/donut-chart";

export function Demo() {
  return (
    <View class="w-full max-w-80">
      <DonutChart
        title="Traffic"
        centerValue="12.4k"
        centerLabel="visits"
        data={[
          { label: "Search", value: 5200 },
          { label: "Social", value: 3100 },
          { label: "Direct", value: 2600 },
          { label: "Ads", value: 1500 },
        ]}
      />
    </View>
  );
}
