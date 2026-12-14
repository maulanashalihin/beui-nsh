import { signal, Text, View } from "nsh";
import { VoiceNote } from "../../components/agents/voice-note";

export function Demo() {
  const sent = signal("");
  return (
    <View class="w-full max-w-80 gap-2">
      <VoiceNote maxDuration={60} onSend={(s) => sent.set(`${s}s note sent`)} onDiscard={() => sent.set("")} />
      <If when={sent().length > 0}>
        <Text class="text-xs text-success">{sent()}</Text>
      </If>
    </View>
  );
}
