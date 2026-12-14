import { LayoutAnimation, Text, View } from "nsh";
import { StatusIcon } from "../motion/status-icon";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export type TodoItemStatus = "pending" | "in-progress" | "completed" | "cancelled";

export interface TodoItem {
  id: string;
  title: string;
  status?: TodoItemStatus;
  /** Ring fill 0..100 while in progress, shown as a percent. */
  progress?: number;
  detail?: string;
}

export interface TodoListProps {
  items: TodoItem[];
  title?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Collapse by itself once every item completes. Default: true */
  collapseOnComplete?: boolean;
  disabled?: boolean;
  className?: string;
}

function RowGlyph(props: { status: TodoItemStatus; progress?: number }) {
  if (props.status === "completed") return <StatusIcon status="success" decorative size="sm" />;
  if (props.status === "cancelled") return <StatusIcon status="error" decorative size="sm" />;
  if (props.status === "in-progress") return <StatusIcon status="syncing" decorative size="sm" />;
  return (
    <View class="size-4 items-center justify-center rounded-full border border-border-strong">
      <View class="size-1.5 rounded-full bg-border-strong" />
    </View>
  );
}

/**
 * be-ui's TodoList on NSH: agent task rows with status glyphs, a
 * "completed of total" header that folds the list, and auto-collapse on
 * completion (layout-animated). Progress pins the percent on busy rows.
 */
export function TodoList(props: TodoListProps) {
  const state = controlled(() => props.open, props.defaultOpen ?? true, props.onOpenChange);
  const completed = () => props.items.filter((i) => i.status === "completed").length;
  const allDone = () => props.items.length > 0 && completed() === props.items.length;
  const toggle = () => {
    LayoutAnimation.easeInEaseOut();
    state.set(!state.get());
  };
  const effectivelyOpen = () =>
    state.get() && !(props.collapseOnComplete !== false && allDone());
  return (
    <View class={cn("w-full gap-1.5 rounded-2xl border border-border bg-card p-3", props.className)}>
      <View
        role="button"
        accessibilityLabel={props.title ?? "To-dos"}
        onPress={toggle}
        class="flex-row cursor-pointer items-center justify-between"
      >
        <Text class="text-sm font-medium text-foreground">{props.title ?? "To-dos"}</Text>
        <View class="flex-row items-center gap-1.5">
          <Text class="text-xs tabular-nums text-muted-foreground">
            {`${completed()} of ${props.items.length}`}
          </Text>
          <Text class={cn("text-xs text-muted-foreground transition-transform", effectivelyOpen() ? "rotate-90" : undefined)}>
            {"›"}
          </Text>
        </View>
      </View>
      <If when={effectivelyOpen()}>
        <View class="gap-1">
          <Each of={props.items} key={(item) => item.id}>
            {(item) => {
              const task = item();
              const status = task.status ?? "pending";
              return (
                <View class="flex-row items-center gap-2.5 py-1">
                  <RowGlyph status={status} progress={task.progress} />
                  <Text
                    class={cn(
                      "flex-1 text-sm",
                      status === "completed" ? "text-muted-foreground line-through" : "text-foreground",
                      status === "cancelled" ? "text-muted-foreground line-through" : undefined,
                    )}
                  >
                    {task.title}
                  </Text>
                  <If when={status === "in-progress" && task.progress !== undefined}>
                    <Text class="text-xs tabular-nums text-muted-foreground">{`${task.progress}%`}</Text>
                  </If>
                  <If when={task.detail !== undefined}>
                    <Text class="text-xs text-muted-foreground">{task.detail ?? ""}</Text>
                  </If>
                </View>
              );
            }}
          </Each>
        </View>
      </If>
    </View>
  );
}
