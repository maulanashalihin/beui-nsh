import { Text, View } from "nsh";
import { SwipeDeck } from "../../components/blocks/swipe-deck";

const LABELS: Record<string, string> = {
  a: "Design in Figma",
  b: "Ship the port",
  c: "Write the notes",
  d: "Charge the phone",
};

export function Demo() {
  return (
    <View class="w-full max-w-80">
      <SwipeDeck
        items={["a", "b", "c", "d"]}
        renderCard={(id) => (
          <View class="h-full items-center justify-center p-6">
            <Text class="text-center text-lg font-semibold text-foreground">{LABELS[id]}</Text>
            <Text class="pt-1 text-sm text-muted-foreground">Drag, or use the buttons</Text>
          </View>
        )}
      />
    </View>
  );
}
