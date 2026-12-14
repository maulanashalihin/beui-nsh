import { Text, View, type JSX } from "nsh";
import { Collapsible } from "../motion/collapsible";
import { cn } from "../../lib/utils";

export type MessageBubbleVariant = "default" | "primary" | "muted";
export type MessageBubbleAlign = "start" | "end";

export interface MessageBubbleProps {
  variant?: MessageBubbleVariant;
  align?: MessageBubbleAlign;
  children?: JSX.Element;
  className?: string;
}

const VARIANT_CLASS: Record<MessageBubbleVariant, string> = {
  default: "bg-card border border-border text-card-foreground",
  primary: "bg-primary text-primary-foreground",
  muted: "bg-muted text-foreground",
};

/**
 * be-ui's MessageBubble on NSH: standalone bubble with variant + alignment,
 * as used outside a Message row (toasts, notifications, embedded replies).
 */
export function MessageBubble(props: MessageBubbleProps) {
  return (
    <View class={cn("flex-row", props.align === "end" ? "justify-end" : "justify-start", props.className)}>
      <View
        class={cn(
          "max-w-[85%] gap-1 rounded-3xl px-4 py-2.5",
          VARIANT_CLASS[props.variant ?? "default"],
        )}
      >
        {props.children}
      </View>
    </View>
  );
}

export function MessageBubbleContent(props: { children?: JSX.Element; className?: string }) {
  return <View class={props.className}>{props.children}</View>;
}

export function MessageBubbleGroup(props: { children?: JSX.Element; className?: string }) {
  return <View class={cn("w-full gap-1.5", props.className)}>{props.children}</View>;
}

/** A bubble whose extra content folds away behind its title. */
export function MessageBubbleCollapsible(props: {
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children?: JSX.Element;
  className?: string;
}) {
  return (
    <MessageBubble variant="muted" className={props.className}>
      <Collapsible title={props.title} open={props.open} onOpenChange={props.onOpenChange}>
        <Text class="text-sm text-muted-foreground">{props.children}</Text>
      </Collapsible>
    </MessageBubble>
  );
}
