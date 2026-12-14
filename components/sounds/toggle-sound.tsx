import { Text, View } from "nsh";
import { Button } from "../motion/button";
import { playSound } from "../../lib/sounds/play";

/**
 * be-ui's Toggle sound pair: the same snap rising (on) and falling (off)
 * — press each half to hear the direction.
 */
export function ToggleSoundButton() {
  return (
    <View class="flex-row items-center gap-2">
      <Button
        size="sm"
        variant="secondary"
        accessibilityLabel="Play toggle on sound"
        onPress={() => void playSound("toggle-on")}
      >
        <Text>{"▶ On"}</Text>
      </Button>
      <Button
        size="sm"
        variant="secondary"
        accessibilityLabel="Play toggle off sound"
        onPress={() => void playSound("toggle-off")}
      >
        <Text>{"▶ Off"}</Text>
      </Button>
    </View>
  );
}
