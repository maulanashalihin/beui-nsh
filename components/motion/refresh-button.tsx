import { signal, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { cn } from "../../lib/utils";

export interface RefreshButtonProps {
  /** Called when a refresh starts. */
  onRefresh?: () => void;
  /** Milliseconds the arrow spins. Default: 700 */
  duration?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's RefreshButton on NSH: ↻ spins for `duration` ms on press
 * (native animate-spin while refreshing), then rests.
 */
export function RefreshButton(props: RefreshButtonProps) {
  const refreshing = signal(false);
  return (
    <BaseButton
      accessibilityLabel={props.accessibilityLabel ?? "Refresh"}
      disabled={props.disabled}
      busy={refreshing()}
      onPress={() => {
        if (refreshing()) return;
        refreshing.set(true);
        props.onRefresh?.();
        setTimeout(() => refreshing.set(false), props.duration ?? 700);
      }}
      class={cn(
        "size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground",
        "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
    >
      <Text class={`text-lg text-foreground ${refreshing() ? "animate-spin" : undefined}`}>
        {"↻"}
      </Text>
    </BaseButton>
  );
}
