import { effect, signal, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { cn } from "../../lib/utils";

export interface ResendButtonProps {
  /** Countdown seconds. Default: 30 */
  seconds?: number;
  /** Called when the countdown reaches zero. */
  onAvailable?: () => void;
  /** Called on press; restarts the countdown. */
  onResend?: () => void;
  /** Start counting on mount. Default: true */
  startOnMount?: boolean;
  disabled?: boolean;
  className?: string;
}

/**
 * be-ui's ResendButton on NSH: counts down "Resend in Ns" (tabular,
 * ticking each second), then enables; pressing resends and restarts.
 */
export function ResendButton(props: ResendButtonProps) {
  const total = props.seconds ?? 30;
  const remaining = signal(props.startOnMount === false ? 0 : total);
  let fired = props.startOnMount === false;
  let timer: number | undefined;

  const start = () => {
    remaining.set(total);
    fired = false;
    if (timer !== undefined) clearInterval(timer);
    timer = setInterval(() => {
      remaining.update((n) => {
        const next = n - 1;
        if (next <= 0 && !fired) {
          fired = true;
          props.onAvailable?.();
          if (timer !== undefined) clearInterval(timer);
          return 0;
        }
        return Math.max(0, next);
      });
    }, 1000);
  };

  effect(() => {
    if (props.startOnMount !== false) start();
    return () => {
      if (timer !== undefined) clearInterval(timer);
    };
  });

  const ready = () => remaining() === 0;
  return (
    <BaseButton
      accessibilityLabel={ready() ? "Resend code" : `Resend available in ${remaining()} seconds`}
      disabled={props.disabled || !ready()}
      onPress={() => {
        props.onResend?.();
        start();
      }}
      class={cn(
        "h-9 cursor-pointer items-center justify-center rounded-full px-4",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed",
        ready()
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "bg-transparent text-muted-foreground",
        props.className,
      )}
    >
      <Text class="text-sm font-medium tabular-nums">
        {ready() ? "Resend code" : `Resend in ${remaining()}s`}
      </Text>
    </BaseButton>
  );
}
