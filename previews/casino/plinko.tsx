import { View } from "nsh";
import { Plinko } from "../../components/casino/plinko";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <Plinko rows={10} />
    </View>
  );
}
