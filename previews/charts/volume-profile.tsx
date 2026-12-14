import { View } from "nsh";
import { VolumeProfile } from "../../components/charts/volume-profile";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <VolumeProfile
        title="Volume by price"
        data={[
          { label: "96", volume: 120 },
          { label: "97", volume: 340 },
          { label: "98", volume: 610 },
          { label: "99", volume: 980 },
          { label: "100", volume: 840 },
          { label: "101", volume: 520 },
          { label: "102", volume: 260 },
        ]}
      />
    </View>
  );
}
