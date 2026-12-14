import { signal, View } from "nsh";
import { MultiSelect } from "../../components/motion/multi-select";

export function Demo() {
  const value = signal<string[]>(["tsx"]);
  return (
    <View class="w-full max-w-80">
      <MultiSelect
        value={value()}
        onChange={(v) => value.set(v)}
        placeholder="Add frameworks…"
        accessibilityLabel="Frameworks"
        items={[
          { value: "tsx", label: "TSX (NSH)" },
          { value: "rust", label: "Rust" },
          { value: "react", label: "React" },
          { value: "swift", label: "SwiftUI" },
        ]}
      />
    </View>
  );
}
