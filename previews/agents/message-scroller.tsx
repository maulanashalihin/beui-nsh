import { Text, View } from "nsh";
import { MessageScroller } from "../../components/agents/message-scroller";
import { Message, MessageContent } from "../../components/agents/message";

export function Demo() {
  const rows = Array.from({ length: 12 }, (_, i) => `Message ${i + 1}`);
  return (
    <View style={{ height: 220 }} class="w-full max-w-96 overflow-hidden rounded-2xl border border-border">
      <MessageScroller busy label="Jump to latest">
        <Each of={rows} key={(row) => row}>
          {(row) => (
            <Message from={row().endsWith("1") || row().endsWith("3") ? "user" : "assistant"}>
              <MessageContent from={row().endsWith("1") || row().endsWith("3") ? "user" : "assistant"}>
                <Text class="text-sm">{row()}</Text>
              </MessageContent>
            </Message>
          )}
        </Each>
      </MessageScroller>
    </View>
  );
}
