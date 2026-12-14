import { signal, Text, View } from "nsh";
import { ChatApp } from "../../components/agents/chat-app";
import { Message, MessageContent } from "../../components/agents/message";
import { PromptInput } from "../../components/agents/prompt-input";

export function Demo() {
  const active = signal("port");
  const sent = signal<string[]>([]);
  return (
    <View style={{ height: 380 }} class="w-full max-w-2xl">
      <ChatApp
        className="h-full"
        sidebarTitle="Chats"
        activeChatId={active()}
        onSelectChat={(id) => active.set(id)}
        sidebarItems={[
          { id: "port", label: "Porting be-ui", glyph: "✦" },
          { id: "release", label: "Release notes", glyph: "▤" },
        ]}
        prompt={
          <PromptInput
            models={[{ id: "fast", label: "Fast" }]}
            onSubmit={(text) => sent.update((list) => [...list, text])}
          />
        }
      >
        <View class="gap-3 p-4">
          <Message from="assistant">
            <MessageContent>
              <Text class="text-sm">The whole chat UI is native now — sidebar, scroller, prompt.</Text>
            </MessageContent>
          </Message>
          <Message from="user">
            <MessageContent from="user">
              <Text class="text-sm">And it runs on the phone too?</Text>
            </MessageContent>
          </Message>
          <If when={sent().length > 0}>
            <Text class="text-xs text-muted-foreground">{`Prompt: ${sent().join(" · ")}`}</Text>
          </If>
        </View>
      </ChatApp>
    </View>
  );
}
