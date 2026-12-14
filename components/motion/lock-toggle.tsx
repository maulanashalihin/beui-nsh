import { createMotion, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface LockToggleProps {
  locked?: boolean;
  defaultLocked?: boolean;
  onLockedChange?: (locked: boolean) => void;
  /** Show Locked/Unlocked words beside the glyph. Default: true */
  showLabel?: boolean;
  disabled?: boolean;
  className?: string;
}

/**
 * be-ui's LockToggle on NSH: 🔒/🔓 swap; locking shakes the lock shut
 * (web: the shackle snaps). Locked fills the pill primary.
 */
export function LockToggle(props: LockToggleProps) {
  const state = controlled(() => props.locked, props.defaultLocked ?? false, props.onLockedChange);
  const motion = createMotion();
  return (
    <BaseButton
      accessibilityLabel={state.get() ? "Unlock" : "Lock"}
      disabled={props.disabled}
      onPress={() => {
        const next = !state.get();
        if (next) void motion.play("shake");
        else void motion.play("wiggle");
        state.set(next);
      }}
      class={cn(
        "h-9 flex-row cursor-pointer items-center gap-1.5 rounded-full border px-3.5 transition-colors",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        state.get()
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground hover:bg-muted",
        props.className,
      )}
    >
      <Text style={motion.style} class="text-sm">
        {state.get() ? "🔒" : "🔓"}
      </Text>
      <If when={props.showLabel !== false}>
        <Text class="text-sm font-medium">{state.get() ? "Locked" : "Unlocked"}</Text>
      </If>
    </BaseButton>
  );
}
