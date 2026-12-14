import { signal, Text } from "nsh";
import { MorphingTabs } from "../../components/blocks/morphing-tabs";

export function Demo() {
  const tab = signal("overview");
  return (
    <MorphingTabs
      value={tab()}
      onValueChange={(v) => tab.set(v)}
      items={[
        { id: "overview", label: "Overview", content: <Text class="text-sm text-muted-foreground">Pill track, morphing panel.</Text> },
        { id: "code", label: "Code", content: <Text class="font-mono text-sm text-muted-foreground">{"<MorphingTabs />"}</Text> },
        { id: "settings", label: "Settings", content: <Text class="text-sm text-muted-foreground">Preferences live here.</Text> },
      ]}
    />
  );
}
