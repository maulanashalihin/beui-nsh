import { effect, LayoutAnimation, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface BounceSidebarItem {
  id: string;
  glyph: string;
  label: string;
}

export interface BounceSidebarProps {
  items: BounceSidebarItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's BounceSidebar on NSH: an icon rail whose active pill springs
 * between items with an under-damped bounce (layout spring), glyphs
 * popping as they land.
 */
export function BounceSidebar(props: BounceSidebarProps) {
  const state = controlled(() => props.value, props.defaultValue ?? props.items[0]?.id ?? "", props.onValueChange);
  let last: string | undefined;
  effect(() => {
    const next = state.get();
    if (last !== undefined && last !== next) {
      LayoutAnimation.configureNext({
        duration: 420,
        update: { type: "spring", stiffness: 420, damping: 17, mass: 0.7 },
      });
    }
    last = next;
  });
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? "Sidebar"}
      class={cn("w-[72px] flex-col items-center gap-1.5 rounded-3xl border border-border bg-card p-2", props.className)}
    >
      <Each of={props.items} key={(item) => item.id}>
        {(item) => {
          const entry = item();
          const active = () => state.get() === entry.id;
          return (
            <BaseButton
              accessibilityLabel={entry.label}
              selected={active()}
              onPress={() => state.set(entry.id)}
              class={cn(
                "size-12 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors",
                "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                active() ? "bg-primary text-primary-foreground" : "text-muted-foreground",
              )}
            >
              <Text class="text-base">{entry.glyph}</Text>
              <Text class={cn("text-[9px]", active() ? "font-medium text-primary-foreground" : "text-muted-foreground")}>
                {entry.label}
              </Text>
            </BaseButton>
          );
        }}
      </Each>
    </View>
  );
}
