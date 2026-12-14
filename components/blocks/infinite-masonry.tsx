import { Scroll, Text, View, type JSX } from "nsh";
import { Button } from "../motion/button";
import { Skeleton } from "../motion/loader";
import { cn } from "../../lib/utils";

export interface MasonryItem {
  id: string;
  /** Estimated height for column balancing. */
  height?: number;
}

export interface InfiniteMasonryProps<T extends MasonryItem> {
  items: T[];
  renderItem: (item: T) => JSX.Element;
  onLoadMore?: () => void;
  hasMore?: boolean;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  columns?: number;
  emptyState?: JSX.Element;
  className?: string;
}

/**
 * be-ui's InfiniteMasonry on NSH: balanced columns (by estimated height)
 * in a scroll view, with a load-more affordance and skeleton tail while
 * the next page streams in. (Native List virtualizes rows; masonry
 * columns are app-laid-out, as on the web.)
 */
export function InfiniteMasonry<T extends MasonryItem>(props: InfiniteMasonryProps<T>) {
  const columnCount = Math.max(1, props.columns ?? 2);
  const columns: T[][] = Array.from({ length: columnCount }, () => []);
  const heights = Array<number>(columnCount).fill(0);
  for (const item of props.items) {
    let shortest = 0;
    for (let i = 1; i < columnCount; i++) {
      if (heights[i] < heights[shortest]) shortest = i;
    }
    columns[shortest].push(item);
    heights[shortest] += item.height ?? 140;
  }
  return (
    <View class={cn("w-full gap-3", props.className)}>
      <Scroll style={{ maxHeight: 420 }} class="w-full">
        <If when={props.items.length === 0 && !props.loading}>
          {props.emptyState ?? (
            <Text class="py-8 text-center text-sm text-muted-foreground">Nothing here yet.</Text>
          )}
        </If>
        <View class="flex-row gap-2.5">
          <Each of={columns} key={(_, i) => `col-${i}`}>
            {(column, index) => (
              <View class="flex-1 flex-col gap-2.5">
                <Each of={column()} key={(item) => item.id}>
                  {(item) => props.renderItem(item())}
                </Each>
              </View>
            )}
          </Each>
        </View>
        <If when={props.loading}>
          <View class="flex-row gap-2.5 pt-2.5">
            <Skeleton className="h-36 flex-1" />
            <Skeleton className="h-24 flex-1" />
          </View>
        </If>
      </Scroll>
      <If when={props.error}>
        <View class="flex-row items-center justify-between rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3">
          <Text class="text-sm text-destructive">{props.error}</Text>
          <Button size="sm" variant="secondary" onPress={props.onRetry}>
            <Text>Retry</Text>
          </Button>
        </View>
      </If>
      <If when={props.hasMore && !props.loading && !props.error}>
        <Button variant="secondary" onPress={props.onLoadMore} className="w-full">
          <Text>Load more</Text>
        </Button>
      </If>
    </View>
  );
}
