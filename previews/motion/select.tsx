import { signal, Text, View } from "nsh";
import { Select } from "../../components/motion/select";

export function Demo() {
  const fruit = signal<string | null>(null);
  return (
    <View class="w-full max-w-80 gap-2">
      <Select
        value={fruit()}
        onChange={(v) => fruit.set(v)}
        placeholder="Choose a fruit"
        accessibilityLabel="Fruit"
        items={[
          { value: "apple", label: "Apple" },
          { value: "pear", label: "Pear" },
          { value: "plum", label: "Plum" },
          { value: "fig", label: "Fig", disabled: true },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{`Selected: ${fruit() ?? "none"}`}</Text>
    </View>
  );
}
