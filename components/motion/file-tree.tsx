import { Text, View } from "nsh";
import { Tree, type TreeItem } from "nsh/base";
import { cn } from "../../lib/utils";

export type { TreeItem };

export interface FileTreeProps {
  items: TreeItem[];
  /** Expanded node ids (controlled). */
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (expanded: string[]) => void;
  /** Selected node id (controlled). */
  selected?: string | null;
  defaultSelected?: string | null;
  onSelectedChange?: (id: string | null) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's FileTree on NSH's base Tree: folder/file glyphs (📁 rotates open),
 * indent guides by depth is the platform's; the selected row fills muted.
 * Keyboard: arrows move, Right expands, Left collapses (base-owned).
 */
export function FileTree(props: FileTreeProps) {
  return (
    <Tree
      items={props.items}
      expanded={props.expanded}
      defaultExpanded={props.defaultExpanded}
      onExpandedChange={({ expanded }) => props.onExpandedChange?.(expanded)}
      selected={props.selected}
      defaultSelected={props.defaultSelected}
      onSelectedChange={({ selected }) => props.onSelectedChange?.(selected)}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel ?? "Files"}
      listClass={cn("gap-0.5", props.className)}
      itemClass="h-8 flex-row cursor-pointer items-center gap-2 rounded-lg px-2 text-sm text-foreground hover:bg-muted focus:bg-muted selected:bg-muted disabled:opacity-40"
      renderItem={(entry) => (
        <View style={{ paddingLeft: entry.depth * 14 }} class="flex-row items-center gap-2">
          <Text class="text-xs text-muted-foreground">{entry.folder ? "▸" : "·"}</Text>
          <Text class="text-sm">{entry.folder ? "📁" : "📄"}</Text>
          <Text class="flex-1 text-sm text-foreground">{entry.label}</Text>
        </View>
      )}
    />
  );
}
