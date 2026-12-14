import { Text, type JSX } from "nsh";
import { Menu, MenuItem, MenuSeparator } from "nsh/base";
import { Button } from "./button";
import { cn } from "../../lib/utils";

export interface DropdownMenuItemData {
  id: string;
  label: string;
  shortcut?: string;
  checked?: boolean;
  destructive?: boolean;
  disabled?: boolean;
  separator?: boolean;
}

export interface DropdownMenuProps {
  /** Trigger content; defaults to a secondary button with `label`. */
  trigger?: JSX.Element;
  /** Button label when no custom trigger is given. */
  label?: string;
  items: DropdownMenuItemData[];
  /** Called with the chosen item's id. */
  onSelect?: (id: string) => void;
  className?: string;
}

const ITEM_CLASS =
  "h-8 flex-row cursor-pointer items-center gap-2 rounded-lg px-3 text-foreground hover:bg-muted focus:bg-muted active:bg-muted disabled:opacity-40";
const INDICATOR_CLASS = "w-4 shrink-0 opacity-0 transition-opacity checked:opacity-100";

/**
 * be-ui's DropdownMenu on NSH's base Menu: brand floating panel
 * (rounded-2xl, p-2, one shadow), rounded-lg rows, checkable and
 * destructive items, shortcuts trailing. On phones the same structure
 * presents as a sheet, as native menus do.
 */
export function DropdownMenu(props: DropdownMenuProps) {
  return (
    <Menu
      offset={4}
      popupClass="min-w-52 rounded-2xl border border-border bg-background p-2 text-foreground shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)] transition-opacity duration-100"
      popupStartingClass="opacity-0"
      popupEndingClass="opacity-0"
      backdropClass="bg-black/20"
      trigger={
        props.trigger ?? (
          <Button variant="secondary">
            <Text>{props.label ?? "Menu"}</Text>
            <Text class="text-muted-foreground">{"⌄"}</Text>
          </Button>
        )
      }
      class={props.className}
    >
      <Each of={props.items} key={(item) => item.id}>
        {(item) => {
          const entry = item();
          if (entry.separator) {
            return <MenuSeparator class="mx-2 my-1 h-px bg-border" />;
          }
          return (
            <MenuItem
              disabled={entry.disabled}
              destructive={entry.destructive}
              checked={entry.checked}
              indicatorClass={INDICATOR_CLASS}
              indicator={<Text class="text-xs text-foreground">{"✓"}</Text>}
              onSelect={() => props.onSelect?.(entry.id)}
              accessibilityLabel={entry.label}
              class={cn(
                ITEM_CLASS,
                entry.destructive ? "data-destructive:text-destructive data-destructive:hover:bg-destructive/10" : undefined,
              )}
            >
              <Text class="flex-1 text-sm">{entry.label}</Text>
              {entry.shortcut ? (
                <Text class="font-mono text-xs text-muted-foreground">{entry.shortcut}</Text>
              ) : null}
            </MenuItem>
          );
        }}
      </Each>
    </Menu>
  );
}
