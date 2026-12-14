import { View } from "nsh";
import { HeatCalendar } from "../../components/charts/heat-calendar";

const WEEKS: number[][] = Array.from({ length: 18 }, (_, w) =>
  Array.from({ length: 7 }, (_, d) => {
    const v = (w * 31 + d * 17 + Math.sin(w + d)) % 11;
    return v < 3 ? 0 : v < 5 ? 1 : v < 7 ? 2 : v < 9 ? 3 : 4;
  }),
);

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <HeatCalendar title="Contributions" weeks={WEEKS} />
    </View>
  );
}
