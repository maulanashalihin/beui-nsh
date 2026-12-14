import { signal, Text, View } from "nsh";
import { AnimatedNumber } from "../../components/motion/animated-number";
import { Button } from "../../components/motion/button";

export function Demo() {
  const target = signal(1284);
  return (
    <View class="items-center gap-3">
      <AnimatedNumber value={target()} className="text-3xl font-semibold tracking-tight" />
      <View class="flex-row gap-2">
        <Button size="sm" variant="secondary" onPress={() => target.update((n) => n + 100)}>
          <Text>+100</Text>
        </Button>
        <Button size="sm" onPress={() => target.set(42)}>
          <Text>Set 42</Text>
        </Button>
      </View>
    </View>
  );
}
