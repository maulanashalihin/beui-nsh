import { Text } from "nsh";
import { Pagination as BasePagination } from "nsh/base";
import { cn } from "../../lib/utils";

export interface PaginationProps {
  /** The current page, from 1. */
  page: number;
  /** How many pages there are. */
  totalPages: number;
  /** Called with the picked page. */
  onChange: (page: number) => void;
  /** Only Previous, the current page in words, and Next. Default: false */
  compact?: boolean;
  disabled?: boolean;
  /** What screen readers call the navigation. Default: "Pagination" */
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's Pagination on NSH's base Pagination: pill items, the current page
 * filled primary, ‹ / › / … drawn by renderItem.
 */
export function Pagination(props: PaginationProps) {
  return (
    <BasePagination
      page={props.page}
      totalPages={props.totalPages}
      compact={props.compact}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel ?? "Pagination"}
      previousAccessibilityLabel="Previous page"
      nextAccessibilityLabel="Next page"
      onChange={({ page }) => props.onChange(page)}
      itemClass="h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-2 text-sm text-muted-foreground selected:bg-primary selected:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
      class={cn("flex-row items-center gap-1", props.className)}
      renderItem={({ kind, page }) => (
        <Text class="text-sm">
          {kind === "previous" ? "‹" : kind === "next" ? "›" : kind === "ellipsis" ? "…" : `${page}`}
        </Text>
      )}
    >
      {props.compact ? (
        <Text class="px-1 text-sm tabular-nums text-muted-foreground">
          {`${props.page} of ${props.totalPages}`}
        </Text>
      ) : undefined}
    </BasePagination>
  );
}
