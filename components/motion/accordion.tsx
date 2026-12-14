import { Text, View, type JSX } from "nsh";
import {
  Accordion as BaseAccordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "nsh/base";
import { SPRING_LAYOUT } from "../../lib/ease";
import { cn } from "../../lib/utils";

export interface AccordionEntry {
  value: string;
  title: string;
  content: JSX.Element;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionEntry[];
  /** The open items' values (controlled). */
  value?: string[];
  /** Called with the next open values after a trigger press. */
  onChange?: (value: string[]) => void;
  /** Several items open at once. Default: false */
  multiple?: boolean;
  /** The reveal spring ({ stiffness, damping, mass }). Default: SPRING_LAYOUT */
  revealSpring?: { stiffness: number; damping: number; mass: number };
  className?: string;
}

/**
 * be-ui's Accordion on NSH's base Accordion: title rows divided by hairlines,
 * panels reveal with a spring height (SPRING_LAYOUT; the bouncy variant
 * passes SPRING_BOUNCY). The chevron turns with group-aria-expanded.
 */
export function Accordion(props: AccordionProps) {
  return (
    <BaseAccordion
      value={props.value}
      multiple={props.multiple}
      onChange={({ value }) => props.onChange?.(value)}
      class={cn("w-full", props.className)}
    >
      <Each of={props.items} key={(item) => item.value}>
        {(item) => {
          const entry = item();
          return (
            <AccordionItem value={entry.value} disabled={entry.disabled}>
              <AccordionHeader level={3}>
                <AccordionTrigger class="group w-full cursor-pointer flex-row items-center justify-between py-3 disabled:cursor-not-allowed">
                  <Text class="flex-1 text-sm font-medium text-foreground">{entry.title}</Text>
                  <Text class="text-base text-muted-foreground transition-transform duration-200 group-aria-expanded:rotate-90">
                    {"›"}
                  </Text>
                </AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel reveal revealSpring={props.revealSpring ?? SPRING_LAYOUT}>
                <View class="pb-3">{entry.content}</View>
              </AccordionPanel>
            </AccordionItem>
          );
        }}
      </Each>
    </BaseAccordion>
  );
}
