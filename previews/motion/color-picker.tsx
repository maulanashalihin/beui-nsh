import { signal, View } from "nsh";
import { ColorPicker } from "../../components/motion/color-picker";

export function Demo() {
  const color = signal("#17a8c2");
  return (
    <View class="w-full max-w-80">
      <ColorPicker value={color()} onChange={(v) => color.set(v)} />
    </View>
  );
}
