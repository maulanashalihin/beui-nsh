import { signal, Text, View } from "nsh";
import { DateRangePicker, type DateRangeValue } from "../../components/motion/date-range-picker";

export function Demo() {
  const range = signal<DateRangeValue>(["2026-12-01", "2026-12-14"]);
  return (
    <View class="w-full max-w-80 gap-2">
      <DateRangePicker
        value={range()}
        onChange={(v) => range.set(v)}
        onChangeStart={(v) => range.set(v)}
        presets={[
          { label: "Last 7 days", value: ["2026-12-08", "2026-12-14"], description: "Dec 8 – Dec 14" },
          { label: "This month", value: ["2026-12-01", "2026-12-31"], description: "Dec 1 – Dec 31" },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{`${range()[0] ?? "…"} → ${range()[1] ?? "…"}`}</Text>
    </View>
  );
}
