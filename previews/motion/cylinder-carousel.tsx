import { View } from "nsh";
import { CylinderCarousel } from "../../components/motion/cylinder-carousel";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <CylinderCarousel
        items={[
          { id: "1", label: "Motion", color: "#17a8c2" },
          { id: "2", label: "Charts", color: "#2fae6e" },
          { id: "3", label: "Agents", color: "#d9a521" },
          { id: "4", label: "Casino", color: "#d8453d" },
          { id: "5", label: "Sounds", color: "#262626" },
        ]}
      />
    </View>
  );
}
