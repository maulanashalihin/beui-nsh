import { signal, Text, View } from "nsh";
import { FeedbackWidget } from "../../components/blocks/feedback-widget";

export function Demo() {
  const sent = signal("");
  return (
    <View class="items-center gap-2">
      <FeedbackWidget onSubmit={(m) => sent.set(m)} />
      <If when={sent().length > 0}>
        <Text class="text-xs text-muted-foreground">{`Sent: ${sent()}`}</Text>
      </If>
    </View>
  );
}
