import { signal, Text, View } from "nsh";
import { Button as BaseButton, Popover } from "nsh/base";
import { Button } from "../motion/button";
import { cn } from "../../lib/utils";

export interface OverflowAction {
  id: string;
  label: string;
  glyph?: string;
  destructive?: boolean;
}

export interface OverflowActionsProps {
  /** Always-visible actions. */
  actions: OverflowAction[];
  /** Actions behind the "···" popover. */
  overflow: OverflowAction[];
  onAction?: (id: string) => void;
  className?: string;
}

/**
 * be-ui's OverflowActions block on NSH: primary actions inline, the rest
 * behind a "···" that opens the brand popover panel (native on every
 * platform, sheet-style on phones via Popover).
 */
export function OverflowActions(props: OverflowActionsProps) {
  const open = signal(false);
  return (
    <View class={cn("flex-row items-center gap-2", props.className)}>
      <Each of={props.actions} key={(action) => action.id}>
        {(action) => {
          const item = action();
          return (
            <Button size="sm" variant="secondary" onPress={() => props.onAction?.(item.id)}>
              <Text>{item.label}</Text>
            </Button>
          );
        }}
      </Each>
      <If when={props.overflow.length > 0}>
        <Popover
          open={open()}
          onOpenChange={({ open: next }) => open.set(next)}
          popupClass="min-w-44 rounded-2xl border border-border bg-background p-2 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)]"
          trigger={
            <View class="size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card hover:bg-muted">
              <Text class="text-base text-foreground">{"···"}</Text>
            </View>
          }
        >
          <View class="gap-0.5">
            <Each of={props.overflow} key={(action) => action.id}>
              {(action) => {
                const item = action();
                return (
                  <BaseButton
                    accessibilityLabel={item.label}
                    onPress={() => {
                      props.onAction?.(item.id);
                      open.set(false);
                    }}
                    class={cn(
                      "h-8 flex-row cursor-pointer items-center gap-2 rounded-lg px-3 hover:bg-muted active:bg-muted",
                      item.destructive ? "text-destructive" : "text-foreground",
                    )}
                  >
                    {item.glyph ? <Text class="text-sm">{item.glyph}</Text> : null}
                    <Text class="text-sm">{item.label}</Text>
                  </BaseButton>
                );
              }}
            </Each>
          </View>
        </Popover>
      </If>
    </View>
  );
}
