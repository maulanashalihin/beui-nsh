import { signal, Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { ShaderBackground, type ShaderBackgroundVariant } from "../../components/motion/shader-background";

const ORDER: ShaderBackgroundVariant[] = ["aurora", "waves", "grid"];

export function Demo() {
  const index = signal(0);
  const variant = () => ORDER[index() % ORDER.length];
  return (
    <View class="w-full max-w-96 items-center gap-3">
      <ShaderBackground variant={variant()} height={180}>
        <Text class="text-lg font-semibold text-white">GPU field</Text>
        <Text class="text-sm text-white/80">Animated by nsh.time</Text>
      </ShaderBackground>
      <Button size="sm" variant="secondary" onPress={() => index.update((n) => n + 1)}>
        <Text>{`Variant: ${variant()} — next`}</Text>
      </Button>
    </View>
  );
}
