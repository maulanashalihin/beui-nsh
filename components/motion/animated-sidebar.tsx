import { LayoutAnimation, Text, View, type JSX } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface AnimatedSidebarItem {
  id: string;
  glyph: string;
  label: string;
  badge?: string;
}

export interface AnimatedSidebarProps {
  items: AnimatedSidebarItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Header slot (logo/title or the toggle). */
  header?: JSX.Element;
  footer?: JSX.Element;
  className?: string;
}

/**
 * be-ui's AnimatedSidebar on NSH: a rail that springs between icon-only
 * and labeled widths (layout animation owns every row's glide), active
 * row filled primary, badges trailing while open.
 */
export function AnimatedSidebar(props: AnimatedSidebarProps) {
  const openState = controlled(() => props.open, props.defaultOpen ?? true, props.onOpenChange);
  const activeState = controlled(() => props.value, props.defaultValue ?? props.items[0]?.id ?? "", props.onValueChange);
  const open = () => openState.get();
  const toggle = () => {
    LayoutAnimation.configureNext({ duration: 320, update: { type: "spring", stiffness: 380, damping: 32, mass: 0.8 } });
    openState.set(!open());
  };
  return (
    <View
      style={{ width: open() ? 248 : 72 }}
      class={cn("flex-col gap-1 rounded-3xl border border-border bg-card p-2 transition-none", props.className)}
    >
      <View class="flex-row items-center justify-between px-2 py-1.5">
        <If when={open()}>
          <View class="flex-1">{props.header}</View>
        </If>
        <Text
          role="button"
          accessibilityLabel={open() ? "Collapse sidebar" : "Expand sidebar"}
          onPress={toggle}
          class="size-8 cursor-pointer rounded-full text-center text-sm text-muted-foreground active:bg-muted active:text-foreground"
        >
          {open() ? "‹" : "›"}
        </Text>
      </View>
      <Each of={props.items} key={(item) => item.id}>
        {(item) => {
          const entry = item();
          const active = () => activeState.get() === entry.id;
          return (
            <View
              role="button"
              accessibilityLabel={entry.label}
              onPress={() => activeState.set(entry.id)}
              class={cn(
                "flex-row cursor-pointer items-center gap-2.5 rounded-full px-3 py-2",
                open() ? "justify-start" : "justify-center px-0",
                active() ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted active:bg-muted",
              )}
            >
              <Text class="text-sm">{entry.glyph}</Text>
              <If when={open()}>
                <Text
                  class={cn(
                    "flex-1 text-sm line-clamp-1",
                    active() ? "font-medium text-primary-foreground" : "text-foreground",
                  )}
                >
                  {entry.label}
                </Text>
              </If>
              <If when={open() && entry.badge !== undefined}>
                <View class={cn("rounded-full px-1.5 py-0.5", active() ? "bg-primary-foreground/20" : "bg-muted")}>
                  <Text class={cn("text-[10px] font-semibold", active() ? "text-primary-foreground" : "text-muted-foreground")}>
                    {entry.badge ?? ""}
                  </Text>
                </View>
              </If>
            </View>
          );
        }}
      </Each>
      <View class="flex-1" />
      {props.footer ? <View class="border-t border-border p-2">{props.footer}</View> : null}
    </View>
  );
}
