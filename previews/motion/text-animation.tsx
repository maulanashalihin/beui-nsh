import { signal, Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { TextAnimation, type TextAnimationVariant } from "../../components/motion/text-animation";

const ORDER: TextAnimationVariant[] = ["scramble", "reveal", "cascade", "shimmer", "chromatic"];

export function Demo() {
  const index = signal(0);
  const variant = () => ORDER[index() % ORDER.length];
  return (
    <View class="items-center gap-3">
      <TextAnimation text="Native everywhere" variant={variant()} className="text-2xl font-semibold tracking-tight" />
      <Button size="sm" variant="secondary" onPress={() => index.update((n) => n + 1)}>
        <Text>{`Variant: ${variant()} — next`}</Text>
      </Button>
    </View>
  );
}
