import { signal, Text, View } from "nsh";
import { PullToRefresh } from "../../components/motion/pull-to-refresh";

export function Demo() {
  const items = signal(["Design tokens", "Button port", "Charts in Plot", "Agents batch"]);
  return (
    <View style={{ height: 220 }} class="w-full max-w-80 overflow-hidden rounded-2xl border border-border">
      <PullToRefresh
        items={items()}
        onRefresh={async () => {
          await new Promise((resolve) => setTimeout(resolve, 900));
          items.update((list) => [...list, `Refreshed item ${list.length + 1}`]);
        }}
        renderRow={(item) => (
          <View class="border-b border-border px-4 py-3">
            <Text class="text-sm text-foreground">{item()}</Text>
          </View>
        )}
      />
    </View>
  );
}
