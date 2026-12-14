import { LayoutAnimation, signal, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { cn } from "../../lib/utils";

export interface ExpandableButtonProps {
  icon: string;
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  className?: string;
}

/**
 * be-ui's ExpandableButton on NSH: an icon pill that springs its label
 * open on hover (first tap on touch), revealing what the glyph means.
 */
export function ExpandableButton(props: ExpandableButtonProps) {
  const expanded = signal(false);
  const setExpanded = (next: boolean) => {
    if (expanded() === next) return;
    LayoutAnimation.configureNext({ duration: 260, update: { type: "spring", stiffness: 460, damping: 34 } });
    expanded.set(next);
  };
  return (
    <BaseButton
      accessibilityLabel={props.label}
      disabled={props.disabled}
      onPress={() => {
        // Touch has no hover: first press reveals, second activates.
        if (!expanded()) setExpanded(true);
        else props.onPress?.();
      }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      class={cn(
        "h-10 flex-row cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3",
        "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
    >
      <Text class="text-sm text-foreground">{props.icon}</Text>
      <If when={expanded()}>
        <Text class="text-sm font-medium whitespace-nowrap text-foreground">{props.label}</Text>
      </If>
    </BaseButton>
  );
}

export interface ExpandableChipProps extends ExpandableButtonProps {}

/** Chip-sized twin of ExpandableButton (h-8, text-xs). */
export function ExpandableChip(props: ExpandableChipProps) {
  return (
    <ExpandableButton
      icon={props.icon}
      label={props.label}
      onPress={props.onPress}
      disabled={props.disabled}
      className={cn("h-8 px-2.5 text-xs", props.className)}
    />
  );
}

