import { signal, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface StarRatingProps {
  /** Controlled rating (0..max). */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Number of stars. Default: 5 */
  max?: number;
  readOnly?: boolean;
  disabled?: boolean;
  /** Star size in points. Default: 28 */
  size?: number;
  /** Names per value for screen readers ("3 stars"). */
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's StarRating on NSH: ★ row, filled amber up to the value, press a
 * star to rate (pressing the current value clears to 0, as the web's
 * toggle-off). Hover-preview is pointer-only on the web; native stars
 * show the committed value.
 */
export function StarRating(props: StarRatingProps) {
  const state = controlled(() => props.value, props.defaultValue ?? 0, props.onValueChange);
  const max = props.max ?? 5;
  const stars = Array.from({ length: max }, (_, i) => i + 1);
  const hovered = signal(0);
  const shown = () => (hovered() > 0 ? hovered() : state.get());
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? `${state.get()} of ${max} stars`}
      class={cn("flex-row items-center gap-1", props.className)}
    >
      <Each of={stars} key={(n) => `${n}`}>
        {(n) => {
          const star = n();
          return (
            <Text
              role={props.readOnly ? undefined : "button"}
              accessibilityLabel={`${star} star${star > 1 ? "s" : ""}`}
              onPress={props.readOnly || props.disabled ? undefined : () => state.set(state.get() === star ? 0 : star)}
              onMouseEnter={() => hovered.set(star)}
              onMouseLeave={() => hovered.set(0)}
              style={{ fontSize: props.size ?? 28, lineHeight: (props.size ?? 28) + 6 }}
              class={cn(
                props.readOnly ? undefined : "cursor-pointer",
                props.disabled ? "opacity-40" : undefined,
              )}
              classList={{
                "text-amber-400": shown() >= star,
                "text-muted-foreground": shown() < star,
              }}
            >
              {"★"}
            </Text>
          );
        }}
      </Each>
    </View>
  );
}
