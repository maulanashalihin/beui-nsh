import { BloomMenu } from "../../components/blocks/bloom-menu";
import { signal, Text, View } from "nsh";

export function Demo() {
  const last = signal("");
  return (
    <View class="items-center gap-2 pt-24">
      <BloomMenu
        onSelect={(id) => last.set(id)}
        items={[
          { id: "like", glyph: "♥", label: "Like" },
          { id: "comment", glyph: "💬", label: "Reply" },
          { id: "share", glyph: "⤴", label: "Share" },
          { id: "bookmark", glyph: "🔖", label: "Save" },
          { id: "more", glyph: "···", label: "More" },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{last() ? `Action: ${last()}` : "Tap + to bloom"}</Text>
    </View>
  );
}
