import { Text, View, type JSX } from "nsh";
import { cn } from "../../lib/utils";

export type MessageFrom = "user" | "assistant" | "system";

export interface MessageProps {
  /** Who sent it; "user" rows align to the end, "assistant" to the start. */
  from: MessageFrom;
  children?: JSX.Element;
  className?: string;
}

/**
 * be-ui's Message on NSH: conversation row alignment by sender, with the
 * compound parts below (avatar, content, header, footer, typing).
 */
export function Message(props: MessageProps) {
  return (
    <View
      accessibilityLabel={props.from === "user" ? "user message" : "assistant message"}
      class={cn(
        "w-full flex-row items-end gap-2.5",
        props.from === "user" ? "justify-end" : "justify-start",
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function MessageAvatar(props: { label?: string; className?: string }) {
  const initials = (props.label ?? "A")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
  return (
    <View class={cn("size-8 shrink-0 items-center justify-center rounded-full bg-primary", props.className)}>
      <Text class="text-[11px] font-semibold text-primary-foreground">{initials}</Text>
    </View>
  );
}

export function MessageContent(props: {
  from?: MessageFrom;
  className?: string;
  children?: JSX.Element;
}) {
  const from = props.from ?? "assistant";
  return (
    <View
      class={cn(
        "max-w-[78%] rounded-3xl px-4 py-2.5",
        from === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export function MessageHeader(props: { children?: JSX.Element; className?: string }) {
  return <View class={cn("flex-row items-center gap-2 px-1 pb-1", props.className)}>{props.children}</View>;
}

export function MessageFooter(props: { children?: JSX.Element; className?: string }) {
  return <View class={cn("flex-row items-center gap-2 px-1 pt-1", props.className)}>{props.children}</View>;
}

export function MessageMarker(props: { children?: JSX.Element; className?: string }) {
  return (
    <View class={cn("self-center rounded-full bg-muted px-3 py-1", props.className)}>
      {props.children}
    </View>
  );
}

/** Three bouncing dots while the agent responds. */
export function MessageTyping(props: { className?: string }) {
  return (
    <View
      accessibilityLabel="Responding"
      class={cn("flex-row items-center gap-1 rounded-full bg-muted px-3 py-2.5", props.className)}
    >
      {[0, 1, 2].map((i) => (
        <View
          style={{ width: 6, height: 6, borderRadius: 3, animationDelay: i * 160 }}
          class="animate-bounce bg-muted-foreground"
        />
      ))}
    </View>
  );
}

export function MessageGroup(props: { children?: JSX.Element; className?: string }) {
  return <View class={cn("w-full gap-1.5", props.className)}>{props.children}</View>;
}
