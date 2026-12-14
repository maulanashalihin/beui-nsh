import { View } from "nsh";
import { Mines } from "../../components/casino/mines";

export function Demo() {
  return (
    <View class="w-full max-w-80">
      <Mines layout={[7, 12, 19]} />
    </View>
  );
}
