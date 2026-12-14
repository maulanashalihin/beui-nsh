import { DisconnectSoundButton } from "../../components/sounds/disconnect-sound";
import { Text, View } from "nsh";

export function Demo() {
  return (
    <View class="items-center gap-2">
      <DisconnectSoundButton />
      <Text class="text-xs text-muted-foreground">Synthesized live — no audio files.</Text>
    </View>
  );
}
