import { signal, Text, View } from "nsh";
import { Button, StatefulButton, type StatefulButtonState } from "../../components/motion/button";

export function Demo() {
  const count = signal(0);
  const state = signal<StatefulButtonState>("idle");
  const run = () => {
    if (state() !== "idle") return;
    state.set("loading");
    setTimeout(() => state.set("success"), 900);
    setTimeout(() => state.set("idle"), 1900);
  };
  return (
    <View class="items-center gap-3">
      <View class="flex-row flex-wrap justify-center gap-2">
        <Button onPress={() => count.update((n) => n + 1)}>
          <Text>{`Pressed ${count()}`}</Text>
        </Button>
        <Button variant="secondary" onPress={() => count.update((n) => n + 1)}>
          <Text>Secondary</Text>
        </Button>
        <Button variant="ghost" onPress={() => count.update((n) => n + 1)}>
          <Text>Ghost</Text>
        </Button>
      </View>
      <View class="flex-row items-center gap-2">
        <Button size="sm" onPress={() => count.update((n) => n + 1)}>
          <Text>Small</Text>
        </Button>
        <Button size="lg" onPress={() => count.update((n) => n + 1)}>
          <Text>Large</Text>
        </Button>
        <Button size="icon" accessibilityLabel="Add" onPress={() => count.update((n) => n + 1)}>
          <Text class="text-base">+</Text>
        </Button>
      </View>
      <StatefulButton state={state()} label="Save changes" onPress={run} />
    </View>
  );
}
