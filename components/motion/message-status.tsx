import { Text, View } from "nsh";
import { cn } from "../../lib/utils";

export type MessageStatusValue = "sending" | "sent" | "delivered" | "read";

export interface MessageStatusProps {
  status: MessageStatusValue;
  /** Show the status word beside the ticks. Default: false */
  showLabel?: boolean;
  className?: string;
}

const LABEL: Record<MessageStatusValue, string> = {
  sending: "Sending",
  sent: "Sent",
  delivered: "Delivered",
  read: "Read",
};

/**
 * be-ui's MessageStatus on NSH: sending spinner, one tick sent, double
 * tick delivered (muted) and read (accent). Ticks shorten as the glyphs
 * they are; the color progression carries the meaning.
 */
export function MessageStatus(props: MessageStatusProps) {
  const status = () => props.status;
  return (
    <View accessibilityLabel={LABEL[status()]} class={cn("flex-row items-center gap-1", props.className)}>
      <If when={status() === "sending"}>
        <View class="size-3.5 animate-spin rounded-full border-2 border-muted-foreground/40 border-t-muted-foreground" />
      </If>
      <If when={status() === "sent"}>
        <Text class="text-xs text-muted-foreground">{"✓"}</Text>
      </If>
      <If when={status() === "delivered"}>
        <Text class="text-xs text-muted-foreground">{"✓✓"}</Text>
      </If>
      <If when={status() === "read"}>
        <Text class="text-xs font-semibold text-accent">{"✓✓"}</Text>
      </If>
      <If when={props.showLabel}>
        <Text class="text-xs text-muted-foreground">{LABEL[status()]}</Text>
      </If>
    </View>
  );
}
