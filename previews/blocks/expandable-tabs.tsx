import { signal, Text, View } from "nsh";
import { ExpandableTabs } from "../../components/blocks/expandable-tabs";

export function Demo() {
  const tab = signal("home");
  return (
    <View class="items-center gap-3">
      <ExpandableTabs
        value={tab()}
        onValueChange={(v) => tab.set(v)}
        items={[
          { id: "home", glyph: "⌂", label: "Home" },
          { id: "search", glyph: "⌕", label: "Search" },
          { id: "liked", glyph: "♥", label: "Liked" },
          { id: "settings", glyph: "⚙", label: "Settings" },
        ]}
      />
      <Text class="text-sm text-muted-foreground">{`Active: ${tab()}`}</Text>
    </View>
  );
}
