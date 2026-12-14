import { createMotion, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { SPRING_SWAP } from "../../lib/ease";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface FollowButtonProps {
  following?: boolean;
  defaultFollowing?: boolean;
  onFollowingChange?: (following: boolean) => void;
  /** Who is followed, for the label ("Follow Ada" / "Following"). */
  name?: string;
  disabled?: boolean;
  className?: string;
}

function SwapLabel(props: { text: string }) {
  const motion = createMotion({ enter: "fadeInUp", duration: 200, spring: SPRING_SWAP });
  return (
    <Text style={motion.style} class="text-sm font-medium">
      {props.text}
    </Text>
  );
}

/**
 * be-ui's FollowButton on NSH: primary pill that swaps to a quiet
 * "Following" state (the web's rocket does not exist natively; the label
 * swap carries the state change).
 */
export function FollowButton(props: FollowButtonProps) {
  const state = controlled(() => props.following, props.defaultFollowing ?? false, props.onFollowingChange);
  const followingNow = () => state.get();
  return (
    <BaseButton
      accessibilityLabel={followingNow() ? `Following${props.name ? ` ${props.name}` : ""}` : `Follow${props.name ? ` ${props.name}` : ""}`}
      disabled={props.disabled}
      onPress={() => state.set(!state.get())}
      class={cn(
        "h-9 flex-row cursor-pointer items-center rounded-full px-4 transition-colors",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        followingNow()
          ? "border border-border bg-card text-foreground"
          : "bg-primary text-primary-foreground hover:bg-primary/90",
        props.className,
      )}
    >
      <If when={followingNow()}>
        <SwapLabel text="✓ Following" />
      </If>
      <If when={!followingNow()}>
        <SwapLabel text={props.name ? `Follow ${props.name}` : "Follow"} />
      </If>
    </BaseButton>
  );
}
