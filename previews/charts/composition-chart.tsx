import { View } from "nsh";
import { CompositionChart } from "../../components/charts/composition-chart";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <CompositionChart
        title="Revenue mix"
        data={[
          { category: "Q1", series: "Product", value: 40 },
          { category: "Q1", series: "Services", value: 25 },
          { category: "Q1", series: "Licenses", value: 12 },
          { category: "Q2", series: "Product", value: 48 },
          { category: "Q2", series: "Services", value: 22 },
          { category: "Q2", series: "Licenses", value: 18 },
          { category: "Q3", series: "Product", value: 55 },
          { category: "Q3", series: "Services", value: 20 },
          { category: "Q3", series: "Licenses", value: 24 },
        ]}
      />
    </View>
  );
}
