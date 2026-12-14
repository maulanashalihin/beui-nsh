import { signal, Text, View } from "nsh";
import { RefreshButton } from "../../components/motion/refresh-button";

export function Demo() {
  const n = signal(0);
  return (
    <View class="items-center gap-2">
      <RefreshButton onRefresh={() => n.update((v) => v + 1)} />
      <Text class="text-xs text-muted-foreground">{`Refreshed ${n()}x`}</Text>
    </View>
  );
}
