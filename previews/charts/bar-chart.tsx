import { View } from "nsh";
import { BarChart } from "../../components/charts/bar-chart";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <BarChart
        title="Signups by month"
        data={[
          { label: "Sep", value: 42 },
          { label: "Oct", value: 58 },
          { label: "Nov", value: 51 },
          { label: "Dec", value: 73 },
          { label: "Jan", value: 66 },
        ]}
      />
    </View>
  );
}
