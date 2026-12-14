import { View } from "nsh";
import { SlideGame } from "../../components/casino/slide-game";

export function Demo() {
  return (
    <View class="w-full max-w-md">
      <SlideGame getResult={() => 2.42} />
    </View>
  );
}
