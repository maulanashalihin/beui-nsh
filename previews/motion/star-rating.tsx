import { signal, Text, View } from "nsh";
import { StarRating } from "../../components/motion/star-rating";

export function Demo() {
  const value = signal(0);
  return (
    <View class="items-center gap-2">
      <StarRating value={value()} onValueChange={(v) => value.set(v)} />
      <Text class="text-xs text-muted-foreground">{value() === 0 ? "Tap a star" : `${value()} star${value() > 1 ? "s" : ""}`}</Text>
    </View>
  );
}
