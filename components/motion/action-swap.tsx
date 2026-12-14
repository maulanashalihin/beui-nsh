import { createAnimatedValue, effect, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { EASE_OUT_EASING } from "../../lib/ease";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface ActionSwapItem {
  label: string;
  icon?: string;
}

export interface ActionSwapProps {
  items: ActionSwapItem[];
  /** Controlled index. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  /** "roll" (vertical swap), "fade", or "blur" (≈ fade + scale). Default: "roll" */
  animation?: "roll" | "fade" | "blur";
  /** Press advances to the next item (and wraps). Default: true */
  cycle?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's ActionSwap on NSH: a pill button whose label/icon swaps through
 * the web's variants — roll out/in, fade, or blur-fade — on press, cycling
 * or reporting the pick to the caller.
 */
export function ActionSwap(props: ActionSwapProps) {
  const state = controlled(() => props.value, props.defaultValue ?? 0, props.onValueChange);
  const progress = createAnimatedValue(1);
  const current = () => props.items[Math.max(0, Math.min(props.items.length - 1, state.get()))];

  effect(() => {
    void state.get();
    void progress.timing(0, { duration: 120, easing: EASE_OUT_EASING }).then(async () => {
      await progress.timing(1, { duration: 240, easing: EASE_OUT_EASING });
    });
    return undefined;
  });

  const roll = progress.interpolate({ inputRange: [0, 1], outputRange: [-10, 0] });
  const styleFor = () => {
    if (props.animation === "fade") return { opacity: progress };
    if (props.animation === "blur") {
      return {
        opacity: progress.interpolate({ inputRange: [0.3, 1], outputRange: [0, 1] }),
        transform: [{ scaleX: progress.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) }, { scaleY: progress.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) }],
      };
    }
    return {
      opacity: progress.interpolate({ inputRange: [0, 0.5], outputRange: [0, 1] }),
      transform: [{ translateY: roll }],
    };
  };

  return (
    <BaseButton
      accessibilityLabel={props.accessibilityLabel ?? current()?.label}
      disabled={props.disabled || props.items.length === 0}
      onPress={() => {
        const next = props.cycle === false ? state.get() : (state.get() + 1) % Math.max(1, props.items.length);
        state.set(next);
      }}
      class={cn(
        "h-10 flex-row cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-primary px-4",
        "text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
    >
      <View style={styleFor()} class="flex-row items-center gap-2">
        {current()?.icon ? <Text class="text-sm text-primary-foreground">{current()?.icon}</Text> : null}
        <Text class="text-sm font-medium whitespace-nowrap text-primary-foreground">{current()?.label ?? ""}</Text>
      </View>
    </BaseButton>
  );
}
