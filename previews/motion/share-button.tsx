import { signal, Text, View } from "nsh";
import { ShareButton } from "../../components/motion/share-button";

export function Demo() {
  const last = signal("none");
  return (
    <View class="items-center gap-2">
      <ShareButton onAction={(id) => last.set(id)} />
      <Text class="text-xs text-muted-foreground">{`Last action: ${last()}`}</Text>
    </View>
  );
}
