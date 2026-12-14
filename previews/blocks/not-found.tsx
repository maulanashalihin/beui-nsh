import { signal, Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { NotFound } from "../../components/blocks/not-found";

export function Demo() {
  const variant = signal<"digits" | "terminal" | "minimal">("digits");
  const next = () => variant.set(variant() === "digits" ? "terminal" : variant() === "terminal" ? "minimal" : "digits");
  return (
    <View class="items-center gap-4">
      <NotFound variant={variant()} />
      <Button size="sm" variant="secondary" onPress={next}>
        <Text>{`Style: ${variant()} — switch`}</Text>
      </Button>
    </View>
  );
}
