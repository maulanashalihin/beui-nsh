import { Text, View } from "nsh";
import { Skeleton } from "../motion/loader";
import { cn } from "../../lib/utils";

export type LoadingVariant = "typing" | "thinking" | "shimmer" | "spinner";

export interface LoadingStatesProps {
  variant?: LoadingVariant;
  /** Caption beside the indicator, e.g. "Thinking…". */
  label?: string;
  className?: string;
}

/**
 * be-ui's agent loading states on NSH: typing dots, a thinking line with a
 * breathing dot, skeleton shimmer rows, or a spinner — one component for
 * the in-between moments of a conversation.
 */
export function LoadingStates(props: LoadingStatesProps) {
  const variant = props.variant ?? "typing";
  if (variant === "shimmer") {
    return (
      <View accessibilityLabel={props.label ?? "Loading"} class={cn("w-full gap-2", props.className)}>
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
      </View>
    );
  }
  if (variant === "spinner") {
    return (
      <View accessibilityLabel={props.label ?? "Loading"} class={cn("flex-row items-center gap-2", props.className)}>
        <View class="size-4 animate-spin rounded-full border-2 border-muted border-t-foreground" />
        {props.label ? <Text class="text-sm text-muted-foreground">{props.label}</Text> : null}
      </View>
    );
  }
  if (variant === "thinking") {
    return (
      <View accessibilityLabel={props.label ?? "Thinking"} class={cn("flex-row items-center gap-2", props.className)}>
        <View class="size-2 animate-pulse rounded-full bg-accent" />
        <Text class="text-sm text-muted-foreground">{props.label ?? "Thinking…"}</Text>
      </View>
    );
  }
  return (
    <View accessibilityLabel={props.label ?? "Typing"} class={cn("flex-row items-center gap-1.5", props.className)}>
      {[0, 1, 2].map((i) => (
        <View
          style={{ width: 7, height: 7, borderRadius: 4, animationDelay: i * 160 }}
          class="animate-bounce bg-muted-foreground"
        />
      ))}
      {props.label ? <Text class="pl-1 text-sm text-muted-foreground">{props.label}</Text> : null}
    </View>
  );
}
