import { signal, Text, View } from "nsh";
import { PromptInput } from "../../components/agents/prompt-input";

export function Demo() {
  const sent = signal<string[]>([]);
  return (
    <View class="w-full max-w-96 gap-2">
      <PromptInput
        models={[
          { id: "fast", label: "Fast" },
          { id: "smart", label: "Smart" },
        ]}
        actions={[{ id: "attach", glyph: "📎", label: "Attach" }]}
        onAction={(id) => sent.update((list) => [...list, `[${id}]`])}
        onSubmit={(text) => sent.update((list) => [...list, text])}
      />
      <Text class="text-xs text-muted-foreground">
        {sent().length > 0 ? sent().join(" · ") : "Type, then send — Return submits."}
      </Text>
    </View>
  );
}
