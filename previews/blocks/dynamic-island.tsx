import { signal, Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { DynamicIsland, type DynamicIslandState } from "../../components/blocks/dynamic-island";

const ORDER: DynamicIslandState[] = ["idle", "compact", "expanded"];

export function Demo() {
  const index = signal(0);
  const state = () => ORDER[index() % ORDER.length];
  return (
    <View class="items-center gap-4">
      <DynamicIsland
        state={state()}
        compactLabel="04:12"
        title="Timer finished"
        description="Pasta water is ready."
        actionLabel="Dismiss"
        onAction={() => index.set(0)}
      />
      <Button size="sm" variant="secondary" onPress={() => index.update((n) => n + 1)}>
        <Text>{`Next state (${state()})`}</Text>
      </Button>
    </View>
  );
}
