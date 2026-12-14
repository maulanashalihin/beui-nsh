import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { AnimatedNumber } from "./animated-number";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface AdaptiveStepperProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  /** Accessible name for the value ("Quantity"). */
  name?: string;
  formatValueText?: (value: number) => string;
  className?: string;
}

/**
 * be-ui's AdaptiveStepper on NSH: − value + pill whose value slot widens
 * with the digit count (adaptive, as the web's) while the number rolls
 * through AnimatedNumber on every step.
 */
export function AdaptiveStepper(props: AdaptiveStepperProps) {
  const state = controlled(() => props.value, props.defaultValue ?? 0, props.onValueChange);
  const min = props.min ?? 0;
  const max = props.max ?? 99;
  const step = props.step ?? 1;
  const value = () => state.get();
  const digits = () => `${Math.round(Math.abs(value()))}`.length;
  const stepBy = (delta: number) => {
    const next = Math.max(min, Math.min(max, value() + delta));
    if (next !== value()) state.set(next);
  };
  const btnClass =
    "size-9 cursor-pointer items-center justify-center rounded-full text-foreground transition-all hover:bg-muted active:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <View
      accessibilityLabel={props.name ?? "Value"}
      class={cn("flex-row items-center gap-1 self-start rounded-full border border-border bg-card p-1", props.className)}
    >
      <BaseButton
        accessibilityLabel="Decrease"
        disabled={props.disabled || value() <= min}
        onPress={() => stepBy(-step)}
        class={btnClass}
      >
        <Text class="text-base">{"−"}</Text>
      </BaseButton>
      <View
        style={{ minWidth: Math.max(28, digits() * 10 + 12) }}
        class="items-center justify-center px-1"
      >
        <AnimatedNumber
          value={value()}
          className="text-sm font-medium tabular-nums text-foreground"
        />
      </View>
      <BaseButton
        accessibilityLabel="Increase"
        disabled={props.disabled || value() >= max}
        onPress={() => stepBy(step)}
        class={btnClass}
      >
        <Text class="text-base">{"+"}</Text>
      </BaseButton>
    </View>
  );
}
