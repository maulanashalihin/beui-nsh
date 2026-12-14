import { Text, View, type JSX } from "nsh";
import { Collapsible as BaseCollapsible } from "nsh/base";
import { SPRING_LAYOUT } from "../../lib/ease";
import { cn } from "../../lib/utils";

export interface CollapsibleProps {
  /** The trigger row's title. */
  title: string;
  /** Expanded or not (controlled). */
  open: boolean;
  /** Called with the next state after the trigger is pressed. */
  onOpenChange: (open: boolean) => void;
  /** The content revealed while open. */
  children?: JSX.Element;
  className?: string;
}

/**
 * be-ui's Collapsible on NSH's base Collapsible: a title row whose chevron
 * turns, content revealing with a spring height (SPRING_LAYOUT).
 */
export function Collapsible(props: CollapsibleProps) {
  return (
    <BaseCollapsible
      open={props.open}
      reveal
      revealSpring={SPRING_LAYOUT}
      content={<View class="pt-1">{props.children}</View>}
      class={cn("w-full", props.className)}
    >
      <View
        role="button"
        accessibilityLabel={props.title}
        onPress={() => props.onOpenChange(!props.open)}
        class="flex-row cursor-pointer items-center justify-between py-2"
      >
        <Text class="flex-1 text-sm font-medium text-foreground">{props.title}</Text>
        <Text
          class="text-base text-muted-foreground transition-transform duration-200"
          classList={{ "rotate-90": props.open }}
        >
          {"›"}
        </Text>
      </View>
    </BaseCollapsible>
  );
}
