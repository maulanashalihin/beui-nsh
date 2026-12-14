import { View } from "nsh";
import { StatusBar, type StatusCell } from "../../components/charts/status-bar";

const cells = (seed: number): StatusCell[] =>
  Array.from({ length: 28 }, (_, i) => {
    const v = (i * 7 + seed * 13) % 29;
    return v === 0 ? "down" : v < 3 ? "degraded" : v === 5 ? "unknown" : "up";
  });

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <StatusBar
        title="Last 28 minutes"
        rows={[
          { label: "API", cells: cells(1) },
          { label: "Web", cells: cells(2) },
          { label: "Workers", cells: cells(3) },
        ]}
      />
    </View>
  );
}
