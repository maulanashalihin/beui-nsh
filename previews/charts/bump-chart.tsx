import { View } from "nsh";
import { BumpChart } from "../../components/charts/bump-chart";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <BumpChart
        title="Framework rankings"
        series={[
          { id: "nsh", label: "NSH", ranks: [3, 2, 1, 1] },
          { id: "rn", label: "React Native", ranks: [1, 1, 2, 3] },
          { id: "flutter", label: "Flutter", ranks: [2, 3, 3, 2] },
        ]}
      />
    </View>
  );
}
