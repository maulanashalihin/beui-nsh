import { Text, View } from "nsh";
import { Checkbox as BaseCheckbox } from "nsh/base";
import { cn } from "../../lib/utils";

export interface CheckboxProps {
  /** Checked or not. */
  checked: boolean;
  /** Called with the new state when toggled. */
  onCheckedChange: (checked: boolean) => void;
  /** Neither checked nor unchecked ("select all" over a partial set). */
  indeterminate?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  /** Label text after the box; also its accessible name. */
  label?: string;
  /** Secondary text under the label. */
  description?: string;
  /** Accessible name when there is no visible `label`. */
  ariaLabel?: string;
  className?: string;
}

/**
 * be-ui's Checkbox on NSH's base Checkbox. Per the brand system the box
 * stays a rounded square (rounded-md) — a round one reads as a radio.
 * The check is a text glyph: NSH has no icon font, so ✓ stands in for
 * lucide's Check.
 */
export function Checkbox(props: CheckboxProps) {
  return (
    <BaseCheckbox
      checked={props.checked}
      indeterminate={props.indeterminate}
      disabled={props.disabled}
      invalid={props.invalid}
      accessibilityLabel={props.ariaLabel}
      onChange={({ checked }) => props.onCheckedChange(checked)}
      class={cn("flex-row cursor-pointer items-center gap-2.5 disabled:cursor-not-allowed", props.className)}
      indicatorClass="size-5 items-center justify-center rounded-md border border-border-strong bg-background transition-colors checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-ring"
      indicator={
        <Text
          class="text-[11px] font-bold text-primary-foreground"
          classList={{ "opacity-0": !props.checked && !props.indeterminate }}
        >
          {props.indeterminate ? "–" : "✓"}
        </Text>
      }
    >
      <If when={props.label !== undefined || props.description !== undefined}>
        <View class="gap-0.5">
          <If when={props.label !== undefined}>
            <Text class="text-sm text-foreground">{props.label ?? ""}</Text>
          </If>
          <If when={props.description !== undefined}>
            <Text class="text-xs text-muted-foreground">{props.description ?? ""}</Text>
          </If>
        </View>
      </If>
    </BaseCheckbox>
  );
}
