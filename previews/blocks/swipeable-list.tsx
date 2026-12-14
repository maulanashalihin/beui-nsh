import { signal, Text, View } from "nsh";
import { SwipeableList } from "../../components/blocks/swipeable-list";

export function Demo() {
  const done = signal<string[]>([]);
  return (
    <View class="w-full max-w-96 gap-2">
      <SwipeableList
        items={["Design tokens", "Button", "Charts"]}
        actions={[
          { id: "archive", label: "Archive", glyph: "▤" },
          { id: "delete", label: "Delete", glyph: "🗑", destructive: true },
        ]}
        onAction={(id, actionId) => done.update((list) => [...list, `${actionId}:${id}`])}
        renderItem={(id) => (
          <View class="rounded-2xl border border-border bg-card px-4 py-3.5">
            <Text class="text-sm font-medium text-foreground">{id}</Text>
          </View>
        )}
      />
      <Text class="text-xs text-muted-foreground">
        {done().length > 0 ? done().join(" · ") : "Swipe a row left"}
      </Text>
    </View>
  );
}
