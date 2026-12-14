import { signal, Text, View } from "nsh";
import { ReactionPicker } from "../../components/motion/reaction-picker";

export function Demo() {
  const picked = signal<string | null>(null);
  return (
    <View class="items-center gap-2">
      <ReactionPicker value={picked()} onValueChange={(v) => picked.set(v)} />
      <Text class="text-xs text-muted-foreground">{picked() ? `You reacted ${picked()}` : "Tap a reaction"}</Text>
    </View>
  );
}
