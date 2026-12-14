import { signal, Text, View } from "nsh";
import { ExpandableActionBar } from "../../components/blocks/expandable-action-bar";

export function Demo() {
  const last = signal("");
  return (
    <View class="items-center gap-2">
      <ExpandableActionBar
        onAction={(id) => last.set(id)}
        actions={[
          { id: "like", glyph: "♥", label: "Like" },
          { id: "comment", glyph: "💬", label: "Comment" },
          { id: "share", glyph: "⤴", label: "Share" },
          { id: "bookmark", glyph: "🔖", label: "Bookmark" },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{last() ? `Action: ${last()}` : "Tap + to expand"}</Text>
    </View>
  );
}
