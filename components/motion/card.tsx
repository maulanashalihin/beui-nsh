import { Text, View, type JSX } from "nsh";
import { cn } from "../../lib/utils";

export type CardVariant = "outlined" | "muted";
export type CardSize = "default" | "compact";

export interface CardProps {
  variant?: CardVariant;
  size?: CardSize;
  className?: string;
  children?: JSX.Element;
}

/**
 * be-ui's Card on NSH: rounded-2xl container, no shadow (the brand system).
 * Parts below carry the padding, as on the web.
 */
export function Card(props: CardProps) {
  return (
    <View
      class={cn(
        "overflow-hidden rounded-2xl text-card-foreground",
        props.variant === "muted"
          ? "bg-muted"
          : "border border-border bg-card",
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function CardHeader(props: { className?: string; children?: JSX.Element }) {
  return <View class={cn("flex-col gap-1 px-5 pt-5", props.className)}>{props.children}</View>;
}

export function CardTitle(props: { className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-base font-medium tracking-tight text-card-foreground", props.className)}>
      {props.children}
    </Text>
  );
}

export function CardDescription(props: { className?: string; children?: JSX.Element }) {
  return (
    <Text class={cn("text-sm text-muted-foreground", props.className)}>{props.children}</Text>
  );
}

export function CardContent(props: { className?: string; children?: JSX.Element }) {
  return <View class={cn("px-5 py-3", props.className)}>{props.children}</View>;
}

export function CardFooter(props: { className?: string; children?: JSX.Element }) {
  return (
    <View class={cn("flex-row items-center gap-2 px-5 pb-5", props.className)}>
      {props.children}
    </View>
  );
}
