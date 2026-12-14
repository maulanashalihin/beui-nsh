import { View, type JSX } from "nsh";
import { Popover as BasePopover, type PopoverProps as BasePopoverProps } from "nsh/base";

export interface PopoverProps {
  /** What opens it when pressed. */
  trigger: JSX.Element;
  /** Panel content. */
  children?: JSX.Element;
  /** Side of the trigger. Default: "bottom" */
  placement?: BasePopoverProps["placement"];
  /** Controlled open state; uncontrolled when omitted. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's Popover on NSH's base Popover: brand floating panel anchored to
 * the trigger, closing on outside press / Escape, with a fade entrance.
 */
export function Popover(props: PopoverProps) {
  return (
    <BasePopover
      trigger={props.trigger}
      placement={props.placement}
      open={props.open}
      onOpenChange={({ open }) => props.onOpenChange?.(open)}
      accessibilityLabel={props.accessibilityLabel}
      popupClass="rounded-2xl border border-border bg-background p-3 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)] transition-opacity duration-100"
      popupStartingClass="opacity-0"
      popupEndingClass="opacity-0"
      class={props.className}
    >
      <View class="gap-2 text-foreground">{props.children}</View>
    </BasePopover>
  );
}
