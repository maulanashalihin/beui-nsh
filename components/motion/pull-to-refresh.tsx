import { List, Text, View, type JSX } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface PullToRefreshProps<T> {
  items: T[];
  /** Row renderer, called per recycled cell with the row signal. */
  renderRow: (item: () => T) => JSX.Element;
  /** Called when the pull completes; the spinner shows until it settles. */
  onRefresh?: () => void | Promise<void>;
  /** Controlled refreshing state. */
  refreshing?: boolean;
  defaultRefreshing?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's PullToRefresh on NSH: built on List's native pull-to-refresh —
 * the platform spinner and overscroll are the system's own, and
 * `onRefresh` runs when the pull lands. Height comes from the caller.
 */
export function PullToRefresh<T>(props: PullToRefreshProps<T>) {
  const state = controlled(() => props.refreshing, props.defaultRefreshing ?? false, undefined);
  return (
    <View class={cn("w-full flex-1", props.className)}>
      <List
        each={props.items}
        refreshing={state.get()}
        onRefresh={() => {
          void Promise.resolve(props.onRefresh?.()).then(() => {
            if (props.refreshing === undefined) state.set(false);
          });
          if (props.refreshing === undefined) state.set(true);
        }}
        accessibilityLabel={props.accessibilityLabel ?? "List"}
        style={{ flex: 1 }}
        empty={
          <View class="items-center py-10">
            <Text class="text-sm text-muted-foreground">Nothing here yet — pull to refresh.</Text>
          </View>
        }
      >
        {(item) => props.renderRow(item)}
      </List>
    </View>
  );
}
