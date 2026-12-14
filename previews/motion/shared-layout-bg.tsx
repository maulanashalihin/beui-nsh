import { signal, Text, View } from "nsh";
import { SharedLayoutBg } from "../../components/motion/shared-layout-bg";

export function Demo() {
  const tab = signal("day");
  return (
    <View class="items-center gap-2">
      <SharedLayoutBg
        value={tab()}
        onValueChange={(v) => tab.set(v)}
        items={[
          { id: "day", label: "Day" },
          { id: "week", label: "Week" },
          { id: "month", label: "Month" },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{`Pill travels to ${tab()}`}</Text>
    </View>
  );
}
