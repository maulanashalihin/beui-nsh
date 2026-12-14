import { createAnimatedValue, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { cn } from "../../lib/utils";

export interface SendButtonProps {
  /** Called as the plane takes off. */
  onSend?: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's SendButton on NSH: the plane glyph flies up-right and fades
 * (native animated values), then settles back for the next message.
 */
export function SendButton(props: SendButtonProps) {
  const fly = createAnimatedValue(0);
  const x = fly.interpolate({ inputRange: [0, 1], outputRange: [0, 22] });
  const y = fly.interpolate({ inputRange: [0, 1], outputRange: [0, -18] });
  const fade = fly.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 1, 0] });
  let flying = false;
  return (
    <BaseButton
      accessibilityLabel={props.accessibilityLabel ?? "Send"}
      disabled={props.disabled}
      onPress={() => {
        if (flying) return;
        flying = true;
        props.onSend?.();
        void fly.timing(1, { duration: 420, easing: "easeOut" }).then(async () => {
          fly.set(0);
          flying = false;
        });
      }}
      class={cn(
        "size-10 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground",
        "hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
    >
      <Text
        style={{ opacity: fade, transform: [{ translateX: x }, { translateY: y }] }}
        class="text-base text-primary-foreground"
      >
        {"➤"}
      </Text>
    </BaseButton>
  );
}
