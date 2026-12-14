import { signal, Text, View } from "nsh";
import { WheelPicker } from "../../components/motion/wheel-picker";

export function Demo() {
  const picked = signal("md");
  return (
    <View class="w-full max-w-56 items-center gap-2">
      <WheelPicker
        value={picked()}
        onValueChange={(v) => picked.set(v)}
        options={["xs", "sm", "md", "lg", "xl", "2xl"].map((id) => ({ id, label: id.toUpperCase() }))}
      />
      <Text class="text-xs text-muted-foreground">{`Size: ${picked()}`}</Text>
    </View>
  );
}
