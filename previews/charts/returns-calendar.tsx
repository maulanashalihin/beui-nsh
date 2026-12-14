import { View } from "nsh";
import { ReturnsCalendar } from "../../components/charts/returns-calendar";

const RETURNS: Record<string, number> = Object.fromEntries(
  Array.from({ length: 31 }, (_, i) => {
    const day = i + 1;
    const ret = Math.round((Math.sin(day * 2.7) * 2.4 + Math.cos(day * 0.9)) * 10) / 10;
    return [`2026-12-${String(day).padStart(2, "0")}`, ret];
  }),
);

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <ReturnsCalendar label="December 2026" year={2026} month={12} returns={RETURNS} />
    </View>
  );
}
