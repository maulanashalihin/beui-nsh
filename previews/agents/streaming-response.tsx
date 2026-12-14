import { signal, Text, View } from "nsh";
import { StreamingResponse } from "../../components/agents/streaming-response";
import { Button } from "../../components/motion/button";

const ANSWER =
  "A signal holds the count; only the Text that reads it updates when you press. Layout, text and the reactive graph run in Rust.";

export function Demo() {
  const mounted = signal(true);
  const replay = () => {
    mounted.set(false);
    setTimeout(() => mounted.set(true), 60);
  };
  return (
    <View class="w-full max-w-96 gap-3">
      <If when={mounted()}>
        <StreamingResponse
          text={ANSWER}
          status="streaming"
          sources={[{ id: "docs", title: "Reactivity", domain: "nsh.dev" }]}
        />
      </If>
      <Button size="sm" variant="secondary" onPress={replay}>
        <Text>Replay stream</Text>
      </Button>
    </View>
  );
}
