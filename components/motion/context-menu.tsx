import { Text, type JSX } from "nsh";
import { ContextMenu as BaseContextMenu, MenuItem } from "nsh/base";
import { cn } from "../../lib/utils";

export interface ContextMenuItemData {
  id: string;
  label: string;
  checked?: boolean;
  destructive?: boolean;
  disabled?: boolean;
}

export interface ContextMenuProps {
  /** The element the secondary press / long-press opens the menu on. */
  trigger: JSX.Element;
  items: ContextMenuItemData[];
  /** Called with the chosen item's id. */
  onSelect?: (id: string) => void;
  className?: string;
}

/**
 * be-ui's ContextMenu on NSH's base ContextMenu: right-click (desktop/web),
 * long-press (touch) or Shift+F10 opens the brand panel at the pointer;
 * iOS/Android get the system's menu from the same items.
 */
export function ContextMenu(props: ContextMenuProps) {
  return (
    <BaseContextMenu
      offset={4}
      trigger={props.trigger}
      popupClass="min-w-48 rounded-2xl border border-border bg-background p-2 text-foreground shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)]"
      backdropClass="bg-black/20"
      items={props.items.map((item) => ({
        id: item.id,
        label: item.label,
        checked: item.checked,
        destructive: item.destructive,
        disabled: item.disabled,
      }))}
      onSelect={({ id }) => props.onSelect?.(id)}
      class={props.className}
    >
      <Each of={props.items} key={(item) => item.id}>
        {(item) => {
          const entry = item();
          return (
            <MenuItem
              disabled={entry.disabled}
              destructive={entry.destructive}
              checked={entry.checked}
              indicatorClass="w-4 shrink-0 opacity-0 transition-opacity checked:opacity-100"
              indicator={<Text class="text-xs text-foreground">{"✓"}</Text>}
              onSelect={() => props.onSelect?.(entry.id)}
              accessibilityLabel={entry.label}
              class={cn(
                "h-8 flex-row cursor-pointer items-center gap-2 rounded-lg px-3 text-foreground hover:bg-muted focus:bg-muted active:bg-muted disabled:opacity-40",
                entry.destructive ? "data-destructive:text-destructive data-destructive:hover:bg-destructive/10" : undefined,
              )}
            >
              <Text class="flex-1 text-sm">{entry.label}</Text>
            </MenuItem>
          );
        }}
      </Each>
    </BaseContextMenu>
  );
}
