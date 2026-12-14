import { Text } from "nsh";
import { Switch as BaseSwitch } from "nsh/base";
import { cn } from "../../lib/utils";

export interface SwitchProps {
  /** Whether the switch is on. */
  checked: boolean;
  /** Called with the new state when toggled. */
  onCheckedChange: (checked: boolean) => void;
  /** Dims the switch and stops it from toggling. */
  disabled?: boolean;
  /** Visible text beside the switch, also its accessible name. */
  label?: string;
  /** Accessible name when there is no visible `label`. */
  ariaLabel?: string;
  /** Classes merged onto the root element. */
  className?: string;
}

/**
 * be-ui's Switch on NSH's base Switch: h-7 w-12 pill track, size-5 thumb.
 * The web thumb rides a heavy spring (stiffness 800, damping 80, mass 4);
 * the native thumb transitions its transform on the same settle feel.
 * The web's press squish and disabled shake need gesture values the base
 * switch does not expose; active: scale stands in for the squish.
 */
export function Switch(props: SwitchProps) {
  return (
    <BaseSwitch
      checked={props.checked}
      disabled={props.disabled}
      accessibilityLabel={props.ariaLabel}
      onChange={({ checked }) => props.onCheckedChange(checked)}
      class={cn("flex-row cursor-pointer items-center gap-3 disabled:cursor-not-allowed", props.className)}
      trackClass="h-7 w-12 flex-row cursor-pointer items-center rounded-full bg-muted-foreground/60 px-1 transition-colors duration-200 checked:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
      thumbClass="size-5 rounded-full bg-background shadow-sm transition-transform active:scale-[0.92] checked:translate-x-5"
      thumbStyle={{
        transitionProperty: "transform",
        transitionDuration: 220,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <If when={props.label !== undefined}>
        <Text class="text-sm text-foreground">{props.label ?? ""}</Text>
      </If>
    </BaseSwitch>
  );
}
