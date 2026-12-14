import { createAnimatedValue, LayoutAnimation, signal, Text, View } from "nsh";
import { controlledArray } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface SortableStackItem {
  id: string;
  label: string;
  detail?: string;
}

export interface SortableStackProps {
  items: SortableStackItem[];
  /** Controlled order (the same items, reordered). */
  value?: SortableStackItem[];
  defaultValue?: SortableStackItem[];
  onValueChange?: (items: SortableStackItem[]) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

const ROW_HEIGHT = 52;

/**
 * be-ui's SortableStack on NSH: drag the ⠿ handle — the row follows your
 * finger on a native pan value, siblings glide aside (layout animation),
 * and releasing commits the new order.
 */
export function SortableStack(props: SortableStackProps) {
  const order = controlledArray(() => props.value, props.defaultValue ?? props.items, props.onValueChange);
  const dragY = createAnimatedValue(0);
  const draggingId = signal<string | null>(null);
  const startIndex = signal(0);

  const commit = async (id: string) => {
    const value = await dragY.getValue();
    const from = startIndex();
    const to = Math.max(0, Math.min(order.get().length - 1, from + Math.round(value / ROW_HEIGHT)));
    draggingId.set(null);
    dragY.set(0);
    if (to === from) return;
    LayoutAnimation.configureNext({ duration: 280, update: { type: "spring", stiffness: 420, damping: 32 } });
    const next = [...order.get()];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    order.set(next);
    void id;
  };

  return (
    <View accessibilityLabel={props.accessibilityLabel ?? "Sortable list"} class={cn("w-full gap-1.5", props.className)}>
      <Each of={order.get()} key={(item) => item.id}>
        {(item, index) => {
          const entry = item();
          const isDragging = () => draggingId() === entry.id;
          return (
            <View
              style={{
                height: ROW_HEIGHT,
                zIndex: isDragging() ? 10 : 0,
                transform: isDragging() ? [{ translateY: dragY }] : [{ translateY: 0 }],
              }}
              class={cn(
                "flex-row items-center gap-2 rounded-2xl border px-3",
                isDragging()
                  ? "border-border-strong bg-muted shadow-md"
                  : "border-border bg-card",
              )}
            >
              <View
                role="button"
                accessibilityLabel={`Drag to reorder ${entry.label}`}
                pan={{ y: dragY }}
                onPanStart={() => {
                  draggingId.set(entry.id);
                  startIndex.set(index());
                }}
                onPanEnd={() => void commit(entry.id)}
                class={cn(
                  "size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground",
                  props.disabled ? "opacity-40" : "cursor-grab active:cursor-grabbing active:bg-muted",
                )}
              >
                <Text class="text-sm">{"⠿"}</Text>
              </View>
              <View class="flex-1 gap-0.5">
                <Text class="text-sm font-medium text-foreground">{entry.label}</Text>
                {entry.detail ? <Text class="text-xs text-muted-foreground">{entry.detail}</Text> : null}
              </View>
            </View>
          );
        }}
      </Each>
    </View>
  );
}
