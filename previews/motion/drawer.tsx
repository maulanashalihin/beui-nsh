import { signal, Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { Drawer } from "../../components/motion/drawer";

export function Demo() {
  const open = signal(false);
  return (
    <View class="items-center">
      <Button variant="secondary" onPress={() => open.set(true)}>
        <Text>Open drawer</Text>
      </Button>
      <Drawer open={open()} onOpenChange={(v) => open.set(v)} title="Menu" description="Drawer from the right edge.">
        <View class="gap-1 pt-2">
          <Text class="py-1.5 text-sm text-foreground">Profile</Text>
          <Text class="py-1.5 text-sm text-foreground">Settings</Text>
          <Text class="py-1.5 text-sm text-destructive">Sign out</Text>
        </View>
      </Drawer>
    </View>
  );
}
