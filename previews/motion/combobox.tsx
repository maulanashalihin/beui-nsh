import { signal, Text, View } from "nsh";
import { Combobox } from "../../components/motion/combobox";

export function Demo() {
  const value = signal<string[]>(["pear"]);
  return (
    <View class="w-full max-w-80 gap-2">
      <Combobox
        value={value()}
        onChange={(v) => value.set(v)}
        placeholder="Type a fruit…"
        accessibilityLabel="Fruit"
        items={[
          { value: "apple", label: "Apple" },
          { value: "pear", label: "Pear" },
          { value: "plum", label: "Plum" },
          { value: "fig", label: "Fig" },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{`Value: ${value().join(", ") || "none"}`}</Text>
    </View>
  );
}
