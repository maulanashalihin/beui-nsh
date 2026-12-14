import { View } from "nsh";
import { SortableStack } from "../../components/motion/sortable-stack";

export function Demo() {
  return (
    <View class="w-full max-w-80">
      <SortableStack
        items={[
          { id: "1", label: "Design tokens", detail: "theme.json" },
          { id: "2", label: "Button", detail: "components/motion/button.tsx" },
          { id: "3", label: "Charts", detail: "17 in Plot" },
        ]}
      />
    </View>
  );
}
