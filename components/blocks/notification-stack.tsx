import { LayoutAnimation, signal, Text, View } from "nsh";
import { cn } from "../../lib/utils";

export interface NotificationItem {
  id: string;
  title: string;
  body?: string;
  time?: string;
}

export interface NotificationStackProps {
  notifications: NotificationItem[];
  /** Called when the stack expands/collapses. */
  onExpandedChange?: (expanded: boolean) => void;
  className?: string;
}

function Card(props: { item: NotificationItem; ghost?: boolean }) {
  if (props.ghost) {
    return <View class="absolute inset-x-4 top-2 bottom-0 rounded-2xl border border-border bg-muted opacity-60" />;
  }
  return (
    <View class="flex-row items-start gap-3 rounded-2xl border border-border bg-card p-4">
      <View class="size-2.5 mt-1.5 shrink-0 rounded-full bg-accent" />
      <View class="flex-1 gap-0.5">
        <Text class="text-sm font-medium text-foreground">{props.item.title}</Text>
        {props.item.body ? <Text class="text-sm text-muted-foreground">{props.item.body}</Text> : null}
        {props.item.time ? <Text class="text-xs text-muted-foreground">{props.item.time}</Text> : null}
      </View>
    </View>
  );
}

/**
 * be-ui's NotificationStack block on NSH: cards peek behind the newest
 * while collapsed; a press fans the stack into a springy list (layout
 * animation), another press collapses it back.
 */
export function NotificationStack(props: NotificationStackProps) {
  const expanded = signal(false);
  const toggle = () => {
    LayoutAnimation.configureNext({
      duration: 340,
      update: { type: "spring", stiffness: 380, damping: 32, mass: 0.7 },
      create: { type: "easeOut", property: "opacity" },
      delete: { type: "easeIn", property: "opacity" },
    });
    expanded.set(!expanded());
    props.onExpandedChange?.(expanded());
  };
  const items = () => props.notifications;
  return (
    <View class={cn("w-full max-w-96", props.className)}>
      <If when={!expanded() && items().length > 0}>
        <View class="relative">
          <If when={items().length > 1}>
            <Card item={items()[0]} ghost />
          </If>
          <Card item={items()[items().length - 1]} />
          <View
            role="button"
            accessibilityLabel={`Show all ${items().length} notifications`}
            onPress={toggle}
            class="absolute inset-0 cursor-pointer"
          />
        </View>
        <Text
          role="button"
          accessibilityLabel="Expand notifications"
          onPress={toggle}
          class="cursor-pointer pt-2 text-center text-xs font-medium text-muted-foreground active:text-foreground"
        >
          {`See all ${items().length} notifications`}
        </Text>
      </If>
      <If when={expanded()}>
        <View class="gap-2">
          <Each of={items()} key={(item) => item.id}>
            {(item) => <Card item={item()} />}
          </Each>
          <Text
            role="button"
            accessibilityLabel="Collapse notifications"
            onPress={toggle}
            class="cursor-pointer pt-1 text-center text-xs font-medium text-muted-foreground active:text-foreground"
          >
            {"Show less"}
          </Text>
        </View>
      </If>
      <If when={items().length === 0}>
        <View class="items-center gap-1 rounded-2xl border border-border bg-card p-6">
          <Text class="text-sm font-medium text-foreground">All caught up</Text>
          <Text class="text-xs text-muted-foreground">No notifications.</Text>
        </View>
      </If>
    </View>
  );
}
