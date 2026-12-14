import { View } from "nsh";
import { Crash } from "../../components/casino/crash";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <Crash variant="plane" bet={1} bustPoint={3.24} />
    </View>
  );
}
