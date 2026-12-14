import { signal, Text, View } from "nsh";
import { MessageBubble, MessageBubbleCollapsible } from "../../components/agents/message-bubble";

export function Demo() {
  const open = signal(false);
  return (
    <View class="w-full max-w-80 gap-2">
      <MessageBubble variant="primary" align="end">
        <Text class="text-sm">Primary bubble, end-aligned.</Text>
      </MessageBubble>
      <MessageBubbleCollapsible title="Sources (2)" open={open()} onOpenChange={(v) => open.set(v)}>
        Docs and the changelog.
      </MessageBubbleCollapsible>
    </View>
  );
}
