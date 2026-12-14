import { signal, Text, View } from "nsh";
import { BottomSheet } from "../../components/motion/bottom-sheet";
import { Button } from "../../components/motion/button";

export function Demo() {
  const open = signal(false);
  return (
    <View class="items-center">
      <Button variant="secondary" onPress={() => open.set(true)}>
        <Text>Open sheet</Text>
      </Button>
      <BottomSheet
        open={open()}
        onOpenChange={(v) => open.set(v)}
        title="Filters"
        description="Drag between detents, swipe down to dismiss."
        footer={
          <Button onPress={() => open.set(false)}>
            <Text>Done</Text>
          </Button>
        }
      >
        <View class="gap-1 pt-2">
          <Text class="py-1.5 text-sm text-foreground">Free shipping only</Text>
          <Text class="py-1.5 text-sm text-foreground">In stock</Text>
          <Text class="py-1.5 text-sm text-foreground">On sale</Text>
        </View>
      </BottomSheet>
    </View>
  );
}
