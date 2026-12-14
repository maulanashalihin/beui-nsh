import { View } from "nsh";
import { FunnelChart } from "../../components/charts/funnel-chart";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <FunnelChart
        title="Signup funnel"
        unit="users"
        stages={[
          { label: "Visited", value: 10000 },
          { label: "Signed up", value: 4200 },
          { label: "Activated", value: 2100 },
          { label: "Paid", value: 640 },
        ]}
      />
    </View>
  );
}
