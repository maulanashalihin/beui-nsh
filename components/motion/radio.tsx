import { Text, View } from "nsh";
import { Radio, RadioGroup } from "nsh/base";
import { cn } from "../../lib/utils";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** The chosen option's value. */
  value: string;
  /** Called with the new value when an unchecked radio is pressed. */
  onValueChange: (value: string) => void;
  options: RadioOption[];
  /** "vertical" (default) or "horizontal": also picks the arrow keys. */
  orientation?: "vertical" | "horizontal";
  disabled?: boolean;
  /** What screen readers call the set ("Plan", "Sort by"). */
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's Radio group on NSH's base RadioGroup + Radio: ring box with a dot
 * that fades in (group-checked), label and optional description beside it.
 */
export function RadioGroupField(props: RadioGroupProps) {
  return (
    <RadioGroup
      axis={props.orientation}
      accessibilityLabel={props.accessibilityLabel}
      class={cn(
        "gap-2.5",
        props.orientation === "horizontal" ? "flex-row flex-wrap" : undefined,
        props.className,
      )}
    >
      <Each of={props.options} key={(option) => option.value}>
        {(option) => {
          const item = option();
          return (
            <Radio
              checked={props.value === item.value}
              disabled={props.disabled || item.disabled}
              accessibilityLabel={item.label}
              onChange={({ checked }) => {
                if (checked) props.onValueChange(item.value);
              }}
              class="group flex-row cursor-pointer items-center gap-2.5 disabled:cursor-not-allowed"
            >
              <View class="size-5 items-center justify-center rounded-full border border-border-strong bg-background transition-colors group-checked:border-primary group-disabled:opacity-50">
                <View class="size-2 rounded-full bg-primary opacity-0 transition-opacity group-checked:opacity-100" />
              </View>
              <View class="gap-0.5">
                <Text class="text-sm text-foreground">{item.label}</Text>
                <If when={item.description !== undefined}>
                  <Text class="text-xs text-muted-foreground">{item.description ?? ""}</Text>
                </If>
              </View>
            </Radio>
          );
        }}
      </Each>
    </RadioGroup>
  );
}
