import { Text, View } from "nsh";
import { Command, Dialog } from "nsh/base";
import { controlled } from "../../lib/controlled";

export interface CommandPaletteItem {
  id: string;
  label: string;
  group?: string;
  shortcut?: string;
  keywords?: string[];
  disabled?: boolean;
}

export interface CommandPaletteProps {
  items: CommandPaletteItem[];
  /** Called with the picked command's id; the palette closes. */
  onSelect?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Trigger label. Default: "Search…" */
  label?: string;
  placeholder?: string;
  className?: string;
}

/**
 * be-ui's CommandPalette block on NSH: a ⌘K-pill trigger opening a Dialog
 * with the base Command list — grouped rows, shortcuts trailing, keyboard
 * built in. (⌘K itself is the host app's keymap to bind.)
 */
export function CommandPalette(props: CommandPaletteProps) {
  const state = controlled(() => props.open, props.defaultOpen ?? false, props.onOpenChange);
  return (
    <View class={props.className}>
      <View
        role="button"
        accessibilityLabel="Open command palette"
        onPress={() => state.set(true)}
        class="h-10 w-64 max-w-full flex-row cursor-pointer items-center justify-between rounded-full border border-border bg-card px-4 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Text class="text-sm text-muted-foreground">{props.label ?? "Search…"}</Text>
        <Text class="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">{"⌘K"}</Text>
      </View>
      <Dialog
        open={state.get()}
        animation="fade"
        onOpenChange={({ open }) => {
          if (!open) state.set(false);
        }}
        backdropClass="bg-black/40"
        class="m-auto w-[34rem] max-w-[92%] overflow-hidden rounded-2xl border border-border bg-background"
        accessibilityLabel="Command palette"
      >
        <Command
          autoFocus
          placeholder={props.placeholder ?? "Type a command…"}
          accessibilityLabel="Commands"
          searchClass="text-sm text-foreground placeholder:text-muted-foreground"
          searchBarClass="flex-row items-center gap-2 border-b border-border px-4"
          listClass="gap-0.5 p-2"
          itemClass="h-9 flex-row cursor-pointer items-center gap-2 rounded-lg px-3 text-sm text-foreground hover:bg-muted focus:bg-muted active:bg-muted disabled:opacity-40"
          groupClass="px-3 pt-2 pb-1 text-[11px] font-medium tracking-wide text-muted-foreground"
          empty={<Text class="p-4 text-sm text-muted-foreground">No results.</Text>}
          items={props.items.map((item) => ({
            id: item.id,
            label: item.label,
            group: item.group ?? null,
            shortcut: item.shortcut ?? null,
            keywords: item.keywords,
            disabled: item.disabled,
          }))}
          onSelect={({ id }) => {
            props.onSelect?.(id);
            state.set(false);
          }}
          onCancel={() => state.set(false)}
        />
      </Dialog>
    </View>
  );
}

