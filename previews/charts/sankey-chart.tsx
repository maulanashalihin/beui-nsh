import { View } from "nsh";
import { SankeyChart } from "../../components/charts/sankey-chart";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <SankeyChart
        title="Acquisition flow"
        links={[
          { source: "Visit", target: "Signup", value: 4200 },
          { source: "Signup", target: "Activated", value: 2100 },
          { source: "Signup", target: "Dropped", value: 2100 },
          { source: "Activated", target: "Paid", value: 640 },
          { source: "Activated", target: "Free", value: 1460 },
        ]}
      />
    </View>
  );
}
