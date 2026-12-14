import { Text, View, type JSX } from "nsh";
import { AISidebar, type AISidebarItem } from "./ai-sidebar";
import { cn } from "../../lib/utils";

export interface ChatAppProps {
  /** Sidebar title. Default: "Chats" */
  sidebarTitle?: string;
  sidebarItems?: AISidebarItem[];
  activeChatId?: string;
  onSelectChat?: (id: string) => void;
  /** Main column: messages scroller. */
  children?: JSX.Element;
  /** Prompt input pinned under the messages. */
  prompt?: JSX.Element;
  className?: string;
}

/**
 * be-ui's ChatApp block on NSH: sidebar rail + message column + pinned
 * prompt. Below the md breakpoint (768pt window) the rail hides — the
 * web's collapse-below behavior as a native breakpoint class.
 */
export function ChatApp(props: ChatAppProps) {
  return (
    <View class={cn("flex-row overflow-hidden rounded-3xl border border-border bg-background", props.className)}>
      <View class="hidden md:flex">
        <AISidebar
          title={props.sidebarTitle ?? "Chats"}
          items={props.sidebarItems ?? []}
          activeId={props.activeChatId}
          onSelect={props.onSelectChat}
          footer={
            <View class="flex-row items-center gap-2">
              <View class="size-8 items-center justify-center rounded-full bg-primary">
                <Text class="text-[11px] font-semibold text-primary-foreground">A</Text>
              </View>
              <Text class="text-sm text-foreground">Ada</Text>
            </View>
          }
        />
      </View>
      <View class="min-w-0 flex-1 flex-col">
        <View class="flex-row items-center gap-2 border-b border-border px-4 py-3 md:hidden">
          <Text class="text-sm font-medium text-foreground">{props.activeChatId ?? props.sidebarTitle ?? "Chats"}</Text>
        </View>
        <View class="min-h-0 flex-1">{props.children}</View>
        {props.prompt ? <View class="border-t border-border p-3">{props.prompt}</View> : null}
      </View>
    </View>
  );
}
