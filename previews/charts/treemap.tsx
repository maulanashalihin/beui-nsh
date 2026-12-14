import { View } from "nsh";
import { TreemapChart } from "../../components/charts/treemap";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <TreemapChart
        title="Bundle by area"
        data={[
          { id: "all", parent: "", value: 0 },
          { id: "Motion", parent: "all", value: 0 },
          { id: "Button", parent: "Motion", value: 42 },
          { id: "Tabs", parent: "Motion", value: 28 },
          { id: "Charts", parent: "all", value: 0 },
          { id: "Line", parent: "Charts", value: 36 },
          { id: "Book", parent: "Charts", value: 18 },
          { id: "Agents", parent: "all", value: 0 },
          { id: "Chat", parent: "Agents", value: 31 },
          { id: "Prompt", parent: "Agents", value: 22 },
        ]}
      />
    </View>
  );
}
