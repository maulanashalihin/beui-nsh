import { View } from "nsh";
import { PreviewRail } from "../../components/motion/preview-rail";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <PreviewRail
        items={[
          { id: "1", label: "One", image: "https://picsum.photos/seed/rail1/640/400" },
          { id: "2", label: "Two", image: "https://picsum.photos/seed/rail2/640/400" },
          { id: "3", label: "Three", image: "https://picsum.photos/seed/rail3/640/400" },
        ]}
      />
    </View>
  );
}
