import { createMotion, Text, View, type JSX } from "nsh";
import { SPRING_SWAP } from "../../lib/ease";
import { cn } from "../../lib/utils";

export type AnimatedBadgeVariant = "primary" | "accent" | "destructive" | "success";

export interface AnimatedBadgeProps {
  /** Badge content (a count or a short word). */
  children?: JSX.Element;
  variant?: AnimatedBadgeVariant;
  /** Show a pulsing status dot before the content. Default: false */
  dot?: boolean;
  className?: string;
}

const VARIANT_CLASS: Record<AnimatedBadgeVariant, string> = {
  primary: "bg-primary text-primary-foreground",
  accent: "bg-accent text-accent-foreground",
  destructive: "bg-destructive text-white",
  success: "bg-success text-white",
};

/**
 * be-ui's AnimatedBadge on NSH: a pill that pops in on SPRING_SWAP, with an
 * optional pinging status dot. The web component rolls its number when the
 * count changes; here the pop replays when the badge remounts.
 */
export function AnimatedBadge(props: AnimatedBadgeProps) {
  const motion = createMotion({ enter: "popIn", spring: SPRING_SWAP });
  return (
    <View
      style={motion.style}
      class={cn(
        "flex-row items-center gap-1.5 rounded-full px-2.5 py-1",
        VARIANT_CLASS[props.variant ?? "primary"],
        props.className,
      )}
    >
      {props.dot ? (
        <View class="relative size-2">
          <View class="absolute inset-0 animate-ping rounded-full bg-current opacity-60" />
          <View class="absolute inset-0 rounded-full bg-current" />
        </View>
      ) : null}
      {props.children}
    </View>
  );
}

export function AnimatedBadgeLabel(props: { text: string }) {
  return <Text class="text-[11px] font-semibold">{props.text}</Text>;
}
