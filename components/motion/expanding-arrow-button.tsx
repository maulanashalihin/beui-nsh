import { Text, View, type JSX } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { cn } from "../../lib/utils";

export interface ExpandingArrowButtonProps {
  children?: JSX.Element;
  onPress?: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's ExpandingArrowButton on NSH: label pill whose trailing arrow
 * chip swells and nudges on hover/press — the web's expanding arrow as
 * native state classes with a transform transition.
 */
export function ExpandingArrowButton(props: ExpandingArrowButtonProps) {
  return (
    <BaseButton
      accessibilityLabel={props.accessibilityLabel}
      disabled={props.disabled}
      onPress={props.onPress}
      class={cn(
        "group h-11 flex-row cursor-pointer items-center justify-between gap-3 rounded-full bg-primary pr-1.5 pl-5",
        "text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
    >
      <Text class="text-sm font-medium text-primary-foreground">{props.children}</Text>
      <View class="size-8 items-center justify-center rounded-full bg-primary-foreground/15 transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
        <Text class="text-sm font-semibold text-primary-foreground">{"→"}</Text>
      </View>
    </BaseButton>
  );
}
