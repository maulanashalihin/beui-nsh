import { createAnimatedValue, reduceMotion, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { SPRING_PRESS } from "../../lib/ease";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface PinButtonProps {
  pinned?: boolean;
  defaultPinned?: boolean;
  onPinnedChange?: (pinned: boolean) => void;
  showLabel?: boolean;
  name?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * be-ui's PinButton on NSH: 📌 tilts upright and warms to the accent tint
 * while pinned, with a press pop.
 */
export function PinButton(props: PinButtonProps) {
  const state = controlled(() => props.pinned, props.defaultPinned ?? false, props.onPinnedChange);
  const scale = createAnimatedValue(1);
  const label = () => (state.get() ? "Pinned" : "Pin");
  return (
    <BaseButton
      accessibilityLabel={props.name ? `${label()} ${props.name}` : label()}
      disabled={props.disabled}
      onPress={() => {
        if (!reduceMotion()) {
          scale.set(0.8);
          scale.spring(1, SPRING_PRESS);
        }
        state.set(!state.get());
      }}
      class={cn(
        "h-9 flex-row cursor-pointer items-center gap-1.5 rounded-full border px-3.5 transition-colors",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        state.get()
          ? "border-accent/50 bg-accent/15 text-foreground"
          : "border-border bg-card text-foreground hover:bg-muted",
        props.className,
      )}
      style={{ transform: [{ scaleX: scale }, { scaleY: scale }] }}
    >
      <Text class={cn("text-sm transition-transform", state.get() ? "-rotate-12" : "rotate-0")}>
        {"📌"}
      </Text>
      <If when={props.showLabel}>
        <Text class="text-sm font-medium">{label()}</Text>
      </If>
    </BaseButton>
  );
}
