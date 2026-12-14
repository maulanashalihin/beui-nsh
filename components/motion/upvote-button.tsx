import { createAnimatedValue, reduceMotion, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { AnimatedNumber } from "./animated-number";
import { SPRING_PRESS } from "../../lib/ease";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface UpvoteButtonProps {
  voted?: boolean;
  defaultVoted?: boolean;
  onVotedChange?: (voted: boolean) => void;
  count?: number;
  /** "horizontal" (default) or "vertical" stacked pill. */
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's UpvoteButton on NSH: ▲ pill that fills primary while voted and
 * springs up on press; the count follows `voted` like the web's.
 */
export function UpvoteButton(props: UpvoteButtonProps) {
  const state = controlled(() => props.voted, props.defaultVoted ?? false, props.onVotedChange);
  const lift = createAnimatedValue(0);
  const vertical = props.orientation === "vertical";
  const shown = () => (props.count ?? 0) + (state.get() ? 1 : 0);
  return (
    <BaseButton
      accessibilityLabel={props.accessibilityLabel ?? "Upvote"}
      disabled={props.disabled}
      onPress={() => {
        if (!reduceMotion()) {
          lift.set(-3);
          lift.spring(0, SPRING_PRESS);
        }
        state.set(!state.get());
      }}
      class={cn(
        vertical ? "flex-col gap-0.5 px-3 py-2" : "h-9 flex-row gap-1.5 px-3.5",
        "cursor-pointer items-center rounded-full border border-border transition-colors",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        state.get() ? "border-primary bg-primary text-primary-foreground" : "bg-card text-foreground",
        props.className,
      )}
      style={{ transform: [{ translateY: lift }] }}
    >
      <Text class="text-sm" classList={{ "text-primary-foreground": state.get(), "text-muted-foreground": !state.get() }}>
        {"▲"}
      </Text>
      <If when={props.count !== undefined}>
        <AnimatedNumber value={shown()} className="text-sm tabular-nums" />
      </If>
    </BaseButton>
  );
}
