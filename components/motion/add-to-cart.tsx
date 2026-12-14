import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface AddToCartProps {
  /** Controlled quantity; 0 shows the add button. */
  quantity?: number;
  defaultQuantity?: number;
  onQuantityChange?: (quantity: number) => void;
  /** Most allowed. Default: 99 */
  max?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * be-ui's AddToCart on NSH: "Add to cart" morphs into a − quantity +
 * stepper (the web animates the width; native layout steps to the
 * stepper, which reads just as clearly).
 */
export function AddToCart(props: AddToCartProps) {
  const state = controlled(() => props.quantity, props.defaultQuantity ?? 0, props.onQuantityChange);
  const qty = () => state.get();
  const max = props.max ?? 99;
  return (
    <View class={cn("flex-row items-center", props.className)}>
      <If when={qty() === 0}>
        <BaseButton
          accessibilityLabel="Add to cart"
          disabled={props.disabled}
          onPress={() => state.set(Math.min(max, 1))}
          class="h-10 flex-row cursor-pointer items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Text class="text-sm font-medium">{"🛒 Add to cart"}</Text>
        </BaseButton>
      </If>
      <If when={qty() > 0}>
        <View class="h-10 flex-row items-center gap-1 rounded-full border border-border bg-card px-1">
          <Text
            role="button"
            accessibilityLabel="Decrease quantity"
            onPress={props.disabled ? undefined : () => state.set(Math.max(0, qty() - 1))}
            class="size-8 cursor-pointer rounded-full text-center text-base text-foreground active:bg-muted"
          >
            {"−"}
          </Text>
          <Text class="min-w-6 text-center text-sm font-medium tabular-nums text-foreground">
            {`${qty()}`}
          </Text>
          <Text
            role="button"
            accessibilityLabel="Increase quantity"
            onPress={props.disabled || qty() >= max ? undefined : () => state.set(Math.min(max, qty() + 1))}
            class="size-8 cursor-pointer rounded-full text-center text-base text-foreground active:bg-muted"
          >
            {"+"}
          </Text>
        </View>
      </If>
    </View>
  );
}
