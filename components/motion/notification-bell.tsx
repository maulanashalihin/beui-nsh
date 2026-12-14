import { createMotion, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface NotificationBellProps {
  count?: number;
  defaultCount?: number;
  onCountChange?: (count: number) => void;
  /** Counts above this show as "9+". Default: 9 */
  max?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's NotificationBell on NSH: bell glyph with a count badge; pressing
 * wiggles the bell and clears the count (the web rings then opens).
 */
export function NotificationBell(props: NotificationBellProps) {
  const state = controlled(() => props.count, props.defaultCount ?? 0, props.onCountChange);
  const motion = createMotion();
  const max = props.max ?? 9;
  const badge = () => {
    const n = state.get();
    return n > max ? `${max}+` : `${n}`;
  };
  return (
    <BaseButton
      accessibilityLabel={props.accessibilityLabel ?? (state.get() > 0 ? `${state.get()} notifications` : "Notifications")}
      disabled={props.disabled}
      onPress={() => {
        void motion.play("wiggle");
        if (state.get() > 0) state.set(0);
      }}
      class={cn(
        "size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card",
        "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
    >
      <View style={motion.style}>
        <Text class="text-lg">{"🔔"}</Text>
      </View>
      <If when={state.get() > 0}>
        <View class="absolute -top-1 -right-1 min-w-5 items-center justify-center rounded-full bg-destructive px-1 py-0.5">
          <Text class="text-[10px] font-semibold text-white">{badge()}</Text>
        </View>
      </If>
    </BaseButton>
  );
}
