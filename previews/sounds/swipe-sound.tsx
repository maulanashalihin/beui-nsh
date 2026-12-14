import { SwipeSoundButton } from "../../components/sounds/swipe-sound";
import { Text, View } from "nsh";

export function Demo() {
  return (
    <View class="items-center gap-2">
      <SwipeSoundButton />
      <Text class="text-xs text-muted-foreground">Synthesized live — no audio files.</Text>
    </View>
  );
}
