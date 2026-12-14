import { Text, View } from "nsh";
import { Sparkline } from "../../components/charts/sparkline";

export function Demo() {
  return (
    <View class="flex-row items-center gap-4 rounded-2xl border border-border bg-card px-4 py-3">
      <View>
        <Text class="text-xs text-muted-foreground">Active users</Text>
        <Text class="text-lg font-semibold tabular-nums text-foreground">12,480</Text>
      </View>
      <Sparkline data={[4, 7, 5, 9, 6, 10, 8, 12, 9, 13]} fill />
    </View>
  );
}
