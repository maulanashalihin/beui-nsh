import { Text, View } from "nsh";
import { Button } from "../motion/button";
import { cn } from "../../lib/utils";

export type NotFoundVariant = "digits" | "terminal" | "minimal";

export interface NotFoundProps {
  variant?: NotFoundVariant;
  /** Called by the home button. */
  onHome?: () => void;
  className?: string;
}

/**
 * be-ui's 404 block on NSH (digits / terminal / minimal of the web's five
 * styles): oversized tabular digits, a typed terminal, or a quiet mark —
 * each with a home action. The glitch, magnetic-digit and card-fan styles
 * need per-glyph layout physics; they land with the exotic-motion batch.
 */
export function NotFound(props: NotFoundProps) {
  const variant = props.variant ?? "digits";
  const home = (
    <Button onPress={props.onHome}>
      <Text>Back home</Text>
    </Button>
  );
  if (variant === "terminal") {
    return (
      <View class={cn("w-full max-w-96 gap-3 rounded-2xl border border-border bg-card p-5", props.className)}>
        <Text class="font-mono text-sm text-foreground">{"$ goto /that-page"}</Text>
        <Text class="font-mono text-sm text-destructive">{"404: no such file or directory"}</Text>
        <Text class="font-mono text-sm text-muted-foreground">
          {"$ "}<Text class="animate-pulse text-foreground">{"▌"}</Text>
        </Text>
        <View class="pt-1">{home}</View>
      </View>
    );
  }
  if (variant === "minimal") {
    return (
      <View class={cn("items-center gap-3", props.className)}>
        <Text class="text-sm font-medium text-foreground">This page went missing.</Text>
        <Text class="text-sm text-muted-foreground">The link may be old, or the page moved.</Text>
        {home}
      </View>
    );
  }
  return (
    <View class={cn("items-center gap-3", props.className)}>
      <Text class="text-[96px] leading-[96px] font-semibold tracking-tight tabular-nums text-foreground">404</Text>
      <Text class="text-sm text-muted-foreground">This page doesn't exist.</Text>
      {home}
    </View>
  );
}
