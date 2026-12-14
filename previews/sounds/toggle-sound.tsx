import { Text, View } from "nsh";
import { ToggleSoundButton } from "../../components/sounds/toggle-sound";

export function Demo() {
  return (
    <View class="items-center gap-2">
      <ToggleSoundButton />
      <Text class="text-xs text-muted-foreground">Same snap, rising and falling.</Text>
    </View>
  );
}
