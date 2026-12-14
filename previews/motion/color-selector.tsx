import { signal, Text, View } from "nsh";
import { ColorSelector } from "../../components/motion/color-selector";

export function Demo() {
  const color = signal<string | null>("#17a8c2");
  return (
    <View class="items-center gap-2">
      <ColorSelector
        colors={["#171717", "#767676", "#17a8c2", "#2fae6e", "#d9a521", "#d8453d"]}
        value={color()}
        onChange={(v) => color.set(v)}
      />
      <Text class="font-mono text-xs text-muted-foreground">{color() ?? "none"}</Text>
    </View>
  );
}
