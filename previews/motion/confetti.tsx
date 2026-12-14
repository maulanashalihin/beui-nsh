import { signal, Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { Confetti } from "../../components/motion/confetti";

export function Demo() {
  const burst = signal(0);
  return (
    <View class="items-center gap-2">
      <Confetti burst={burst()} />
      <Button size="sm" onPress={() => burst.update((n) => n + 1)}>
        <Text>Fire confetti</Text>
      </Button>
    </View>
  );
}
