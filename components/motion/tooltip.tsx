import { Text, View, type JSX } from "nsh";
import { Tooltip as BaseTooltip, type TooltipProps as BaseTooltipProps } from "nsh/base";

export interface TooltipProps {
  /** What the bubble says. */
  content: string;
  /** The trigger element the pointer rests on. */
  children?: JSX.Element;
  /** Side of the trigger. Default: "top" */
  placement?: BaseTooltipProps["placement"];
  /** Milliseconds the pointer rests before showing. Default: 500 */
  delay?: number;
}

/**
 * be-ui's Tooltip on NSH: every element takes a `tooltip` prop, so the
 * wrapper hangs the bubble (pill, primary fill, fade transition) on a host
 * view around the trigger. Hover, focus and screen-reader behavior come
 * from the base component.
 */
export function Tooltip(props: TooltipProps) {
  return (
    <View
      class="shrink-0"
      tooltip={
        <BaseTooltip
          placement={props.placement}
          delay={props.delay}
          class="rounded-full bg-primary px-2.5 py-1 transition-opacity duration-100"
          startingClass="opacity-0"
          endingClass="opacity-0"
        >
          <Text class="text-xs text-primary-foreground">{props.content}</Text>
        </BaseTooltip>
      }
    >
      {props.children}
    </View>
  );
}
