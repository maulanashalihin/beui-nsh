import { signal, View } from "nsh";
import { Timeline } from "../../components/motion/timeline";

export function Demo() {
  const active = signal("v2");
  return (
    <View class="w-full max-w-md">
      <Timeline
        value={active()}
        onValueChange={(v) => active.set(v)}
        events={[
          { id: "v1", date: "2026-09", label: "Shipped the web library" },
          { id: "v2", date: "2026-11", label: "Charts and casino" },
          { id: "v3", date: "2026-12", label: "Native port begins" },
          { id: "v4", date: "2027-01", label: "Every platform" },
        ]}
      />
    </View>
  );
}
