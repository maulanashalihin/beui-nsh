import { Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { Popover } from "../../components/motion/popover";

export function Demo() {
  return (
    <Popover
      accessibilityLabel="Account"
      trigger={
        <Button variant="secondary">
          <Text>Account</Text>
          <Text class="text-muted-foreground">{"⌄"}</Text>
        </Button>
      }
    >
      <View class="gap-0.5">
        <Text class="text-sm font-medium text-foreground">Ada Lovelace</Text>
        <Text class="text-xs text-muted-foreground">ada@example.com</Text>
        <Text class="pt-1 text-sm text-foreground">Settings</Text>
        <Text class="text-sm text-foreground">Sign out</Text>
      </View>
    </Popover>
  );
}
