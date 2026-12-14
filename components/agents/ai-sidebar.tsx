import { Text, View, type JSX } from "nsh";
import { cn } from "../../lib/utils";

export interface AISidebarItem {
  id: string;
  label: string;
  glyph?: string;
  active?: boolean;
}

export interface AISidebarProps {
  title?: string;
  items: AISidebarItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  /** Footer content (account row, upgrade card). */
  footer?: JSX.Element;
  className?: string;
}

/**
 * be-ui's AISidebar on NSH: chat-app's conversation rail — title, nav rows
 * with the active one filled, footer slot. Width comes from the caller
 * (flex row parent); the rail itself carries the border.
 */
export function AISidebar(props: AISidebarProps) {
  return (
    <View class={cn("h-full w-64 shrink-0 flex-col border-r border-border bg-card", props.className)}>
      <View class="gap-0.5 px-3 pt-4 pb-2">
        <Text class="px-2 pb-1 text-base font-semibold tracking-tight text-foreground">
          {props.title ?? "Chats"}
        </Text>
        <Each of={props.items} key={(item) => item.id}>
          {(item) => {
            const entry = item();
            const active = () => entry.active === true || props.activeId === entry.id;
            return (
              <View
                role="button"
                accessibilityLabel={entry.label}
                onPress={() => props.onSelect?.(entry.id)}
                class={cn(
                  "flex-row cursor-pointer items-center gap-2.5 rounded-full px-3 py-2",
                  active() ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted active:bg-muted",
                )}
              >
                <Text class="text-sm">{entry.glyph ?? "·"}</Text>
                <Text
                  class={cn("flex-1 text-sm line-clamp-1", active() ? "font-medium text-primary-foreground" : "text-foreground")}
                >
                  {entry.label}
                </Text>
              </View>
            );
          }}
        </Each>
      </View>
      <View class="flex-1" />
      {props.footer ? <View class="border-t border-border p-3">{props.footer}</View> : null}
    </View>
  );
}
