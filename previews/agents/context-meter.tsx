import { signal, Text, View } from "nsh";
import { ContextMeter } from "../../components/agents/context-meter";

export function Demo() {
  const compacted = signal(false);
  const segments = () =>
    compacted()
      ? [
          { key: "sys", label: "System prompt", tokens: 1200 },
          { key: "msgs", label: "Messages", tokens: 8400 },
        ]
      : [
          { key: "sys", label: "System prompt", tokens: 1200 },
          { key: "msgs", label: "Messages", tokens: 42100 },
          { key: "tools", label: "Tool results", tokens: 9800 },
        ];
  return (
    <View class="w-full max-w-96 gap-2">
      <ContextMeter segments={segments()} limit={64000} onCompact={() => compacted.set(true)} />
      <If when={compacted()}>
        <Text class="text-xs text-success">Compacted — summaries replaced the raw turns.</Text>
      </If>
    </View>
  );
}
