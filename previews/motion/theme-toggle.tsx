import { signal, Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { ThemeSurface, ThemeToggle, type ThemeToggleVariant } from "../../components/motion/theme-toggle";

const VARIANTS: ThemeToggleVariant[] = ["circle", "rectangle", "blinds", "fade"];

export function Demo() {
  const variant = signal<ThemeToggleVariant>("circle");
  return (
    <ThemeSurface variant={variant()}>
      <View class="items-center gap-3">
        <ThemeToggle />
        <Text class="text-center text-xs text-muted-foreground">
          Press the toggle — the whole surface reveals the new theme.
        </Text>
        <View class="flex-row gap-1.5">
          <Each of={VARIANTS} key={(v) => v}>
            {(v) => (
              <Button
                size="sm"
                variant={variant() === v() ? "primary" : "secondary"}
                onPress={() => variant.set(v())}
              >
                <Text>{v()}</Text>
              </Button>
            )}
          </Each>
        </View>
      </View>
    </ThemeSurface>
  );
}
