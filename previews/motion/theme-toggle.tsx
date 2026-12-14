import { View } from "nsh";
import { ThemeToggle } from "../../components/motion/theme-toggle";
import { Text } from "nsh";

export function Demo() {
  return (
    <View class="items-center gap-2">
      <ThemeToggle />
      <Text class="text-center text-xs text-muted-foreground">
        Cycles system → dark → light. The whole app re-themes.
      </Text>
    </View>
  );
}
