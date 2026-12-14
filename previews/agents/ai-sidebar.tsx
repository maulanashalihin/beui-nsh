import { signal, Text, View } from "nsh";
import { AISidebar } from "../../components/agents/ai-sidebar";

export function Demo() {
  const active = signal("port");
  return (
    <View style={{ height: 300 }} class="w-full max-w-80 overflow-hidden rounded-2xl border border-border">
      <AISidebar
        title="Chats"
        activeId={active()}
        onSelect={(id) => active.set(id)}
        items={[
          { id: "port", label: "Porting be-ui", glyph: "✦" },
          { id: "release", label: "Release notes", glyph: "▤" },
          { id: "ideas", label: "Ideas", glyph: "○" },
        ]}
        footer={<Text class="text-xs text-muted-foreground">Ada · Pro</Text>}
      />
    </View>
  );
}
