import { createAnimatedValue, reduceMotion, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { AnimatedNumber } from "./animated-number";
import { SPRING_PRESS } from "../../lib/ease";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface LikeButtonProps {
  /** Controlled liked state. */
  liked?: boolean;
  defaultLiked?: boolean;
  onLikedChange?: (liked: boolean) => void;
  /** Base like count; the shown count follows `liked`. */
  count?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's LikeButton on NSH: heart glyph fills destructive and pops on
 * SPRING_PRESS when toggled (web: framer-motion heartbeat). The count
 * rolls with AnimatedNumber.
 */
export function LikeButton(props: LikeButtonProps) {
  const state = controlled(() => props.liked, props.defaultLiked ?? false, props.onLikedChange);
  const scale = createAnimatedValue(1);
  const shown = () => (props.count ?? 0) + (state.get() ? 1 : 0);
  return (
    <BaseButton
      accessibilityLabel={props.accessibilityLabel ?? "Like"}
      disabled={props.disabled}
      onPress={() => {
        if (!reduceMotion()) {
          scale.set(0.7);
          scale.spring(1, SPRING_PRESS);
        }
        state.set(!state.get());
      }}
      class={cn(
        "h-9 flex-row cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
      style={{ transform: [{ scaleX: scale }, { scaleY: scale }] }}
    >
      <Text
        class="text-base"
        classList={{
          "text-destructive": state.get(),
          "text-muted-foreground": !state.get(),
        }}
      >
        {"♥"}
      </Text>
      <If when={props.count !== undefined}>
        <AnimatedNumber value={shown()} className="text-sm tabular-nums text-foreground" />
      </If>
    </BaseButton>
  );
}
