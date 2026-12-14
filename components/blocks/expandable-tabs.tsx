import { effect, LayoutAnimation, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { cn } from "../../lib/utils";

export interface ExpandableTab {
  id: string;
  glyph: string;
  label: string;
}

export interface ExpandableTabsProps {
  items: ExpandableTab[];
  value: string;
  onValueChange: (id: string) => void;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's ExpandableTabs block on NSH: a pill track where only the active
 * tab shows its label; changing tabs springs every label in/out (layout
 * animation), the web's width morph on SF-style spring physics.
 */
export function ExpandableTabs(props: ExpandableTabsProps) {
  let last: string | undefined;
  effect(() => {
    const next = props.value;
    if (last !== undefined && last !== next) {
      LayoutAnimation.configureNext({ duration: 320, update: { type: "spring", stiffness: 420, damping: 34, mass: 0.7 } });
    }
    last = next;
  });
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? "Tabs"}
      class={cn("flex-row self-start rounded-full bg-muted p-1", props.className)}
    >
      <Each of={props.items} key={(item) => item.id}>
        {(item) => {
          const tab = item();
          const active = () => props.value === tab.id;
          return (
            <BaseButton
              accessibilityLabel={tab.label}
              selected={active()}
              onPress={() => props.onValueChange(tab.id)}
              class={cn(
                "h-9 flex-row cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 transition-colors",
                "focus-visible:ring-2 focus-visible:ring-ring",
                active() ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Text class="text-sm">{tab.glyph}</Text>
              <If when={active()}>
                <Text class="text-sm font-medium">{tab.label}</Text>
              </If>
            </BaseButton>
          );
        }}
      </Each>
    </View>
  );
}
