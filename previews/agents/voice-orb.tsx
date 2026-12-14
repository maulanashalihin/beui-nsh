import { signal, Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { VoiceOrb } from "../../components/agents/voice-orb";

export function Demo() {
  const level = signal(0.3);
  return (
    <View class="items-center gap-3">
      <VoiceOrb level={level()} state="speaking" />
      <View class="flex-row gap-2">
        <Button size="sm" variant="secondary" onPress={() => level.set(0.15)}>
          <Text>Quiet</Text>
        </Button>
        <Button size="sm" onPress={() => level.set(0.9)}>
          <Text>Loud</Text>
        </Button>
      </View>
    </View>
  );
}
