import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface ColorSelectorProps {
  colors: string[];
  /** The selected hex; null for none. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's ColorSelector on NSH: a row of swatch discs; the chosen one
 * scales up with a ring (web: a springy layout ring around it).
 */
export function ColorSelector(props: ColorSelectorProps) {
  const state = controlled<string | null>(
    () => props.value,
    props.defaultValue ?? null,
    props.onChange ? (next) => { if (next) props.onChange?.(next); } : undefined,
  );
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? "Color"}
      class={cn("flex-row flex-wrap items-center gap-2", props.className)}
    >
      <Each of={props.colors} key={(color) => color}>
        {(color) => {
          const hex = color();
          const chosen = () => state.get() === hex;
          return (
            <BaseButton
              accessibilityLabel={hex}
              disabled={props.disabled}
              onPress={() => state.set(hex)}
              class={cn(
                "size-8 cursor-pointer items-center justify-center rounded-full border transition-transform",
                "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40",
                chosen() ? "scale-110 border-foreground ring-2 ring-foreground/30" : "border-border hover:scale-105",
              )}
              style={{ backgroundColor: hex }}
            >
              <Text class={cn("text-xs font-bold text-white", chosen() ? undefined : "opacity-0")}>
                {"✓"}
              </Text>
            </BaseButton>
          );
        }}
      </Each>
    </View>
  );
}
