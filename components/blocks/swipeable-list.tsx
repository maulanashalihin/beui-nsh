import { createAnimatedValue, LayoutAnimation, signal, Text, View, type JSX } from "nsh";
import { cn } from "../../lib/utils";

export interface SwipeableAction {
  id: string;
  label: string;
  glyph?: string;
  destructive?: boolean;
}

export interface SwipeableListProps {
  items: string[];
  renderItem: (id: string) => JSX.Element;
  /** Actions revealed by swiping left. */
  actions: SwipeableAction[];
  onAction?: (id: string, actionId: string) => void;
  /** Points per action button. Default: 76 */
  actionWidth?: number;
  className?: string;
}

function SwipeRow(props: {
  id: string;
  actions: SwipeableAction[];
  actionWidth: number;
  onAction: (id: string, actionId: string) => void;
  renderItem: (id: string) => JSX.Element;
}) {
  const dragX = createAnimatedValue(0);
  const open = signal(false);
  const max = -props.actionWidth * props.actions.length;
  return (
    <View class="relative overflow-hidden rounded-2xl">
      <View class="absolute inset-y-0 right-0 flex-row">
        <Each of={props.actions} key={(action) => action.id}>
          {(action) => {
            const item = action();
            return (
              <View
                role="button"
                accessibilityLabel={item.label}
                onPress={() => {
                  LayoutAnimation.easeInEaseOut();
                  open.set(false);
                  dragX.spring(0, { stiffness: 380, damping: 30 });
                  props.onAction(props.id, item.id);
                }}
                style={{ width: props.actionWidth }}
                class={cn(
                  "cursor-pointer items-center justify-center",
                  item.destructive ? "bg-destructive" : "bg-primary",
                )}
              >
                <Text class="text-xs font-medium text-white">{item.glyph ?? item.label}</Text>
              </View>
            );
          }}
        </Each>
      </View>
      <View
        pan={{ x: dragX }}
        onPanEnd={(e) => {
          const shouldOpen = e.translation.x < max / 2;
          open.set(shouldOpen);
          dragX.spring(shouldOpen ? max : 0, { stiffness: 380, damping: 30 });
        }}
        style={{ transform: [{ translateX: dragX }] }}
        class="relative cursor-grab active:cursor-grabbing"
      >
        {props.renderItem(props.id)}
      </View>
    </View>
  );
}

/**
 * be-ui's SwipeableList on NSH: swipe a row left and its actions slide
 * in behind it; releasing past halfway snaps open, short of it springs
 * shut. Actions fire and the row closes.
 */
export function SwipeableList(props: SwipeableListProps) {
  return (
    <View class={cn("w-full gap-2", props.className)}>
      <Each of={props.items} key={(id) => id}>
        {(id) => (
          <SwipeRow
            id={id()}
            actions={props.actions}
            actionWidth={props.actionWidth ?? 76}
            onAction={(rowId, actionId) => props.onAction?.(rowId, actionId)}
            renderItem={props.renderItem}
          />
        )}
      </Each>
    </View>
  );
}
