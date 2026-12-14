import { signal, Text } from "nsh";
import { Tabs, TabsContent } from "../../components/motion/tabs";

export function Demo() {
  const tab = signal("overview");
  return (
    <>
      <Tabs
        value={tab()}
        onValueChange={(v) => tab.set(v)}
        accessibilityLabel="Sections"
        items={[
          { value: "overview", label: "Overview" },
          { value: "code", label: "Code" },
          { value: "settings", label: "Settings" },
        ]}
      />
      <TabsContent>
        <If when={tab() === "overview"}>
          <Text class="text-sm text-muted-foreground">A pill track with a traveling indicator.</Text>
        </If>
        <If when={tab() === "code"}>
          <Text class="font-mono text-sm text-muted-foreground">{"<Tabs value={tab()} />"}</Text>
        </If>
        <If when={tab() === "settings"}>
          <Text class="text-sm text-muted-foreground">Preferences live here.</Text>
        </If>
      </TabsContent>
    </>
  );
}
