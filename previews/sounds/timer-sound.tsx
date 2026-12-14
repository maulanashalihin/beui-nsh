import { TimerSoundButton } from "../../components/sounds/timer-sound";
import { Text, View } from "nsh";

export function Demo() {
  return (
    <View class="items-center gap-2">
      <TimerSoundButton />
      <Text class="text-xs text-muted-foreground">Synthesized live — no audio files.</Text>
    </View>
  );
}
