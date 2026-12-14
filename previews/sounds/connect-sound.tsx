import { ConnectSoundButton } from "../../components/sounds/connect-sound";
import { Text, View } from "nsh";

export function Demo() {
  return (
    <View class="items-center gap-2">
      <ConnectSoundButton />
      <Text class="text-xs text-muted-foreground">Synthesized live — no audio files.</Text>
    </View>
  );
}
