import { signal, Text, View } from "nsh";
import { AddToCart } from "../../components/motion/add-to-cart";

export function Demo() {
  const qty = signal(0);
  return (
    <View class="items-center gap-2">
      <AddToCart quantity={qty()} onQuantityChange={(v) => qty.set(v)} />
      <Text class="text-xs text-muted-foreground">{`${qty()} in cart`}</Text>
    </View>
  );
}
