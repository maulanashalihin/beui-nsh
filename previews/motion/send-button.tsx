import { signal, Text, View } from "nsh";
import { SendButton } from "../../components/motion/send-button";

export function Demo() {
  const sent = signal(0);
  return (
    <View class="items-center gap-2">
      <SendButton onSend={() => sent.update((n) => n + 1)} />
      <Text class="text-xs text-muted-foreground">{`${sent()} sent`}</Text>
    </View>
  );
}
