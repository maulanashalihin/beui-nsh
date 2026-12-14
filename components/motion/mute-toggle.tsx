import { createAnimatedValue, reduceMotion, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { SPRING_PRESS } from "../../lib/ease";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface MuteToggleProps {
  muted?: boolean;
  defaultMuted?: boolean;
  onMutedChange?: (muted: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * be-ui's MuteToggle on NSH: speaker glyph swaps 🔊/🔇 with a press pop.
 */
export function MuteToggle(props: MuteToggleProps) {
  const state = controlled(() => props.muted, props.defaultMuted ?? false, props.onMutedChange);
  const scale = createAnimatedValue(1);
  return (
    <BaseButton
      accessibilityLabel={state.get() ? "Unmute" : "Mute"}
      disabled={props.disabled}
      onPress={() => {
        if (!reduceMotion()) {
          scale.set(0.8);
          scale.spring(1, SPRING_PRESS);
        }
        state.set(!state.get());
      }}
      class={cn(
        "size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card",
        "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
      style={{ transform: [{ scaleX: scale }, { scaleY: scale }] }}
    >
      <Text class="text-base">{state.get() ? "🔇" : "🔊"}</Text>
    </BaseButton>
  );
}
