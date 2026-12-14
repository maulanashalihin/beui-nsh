import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Input } from "./input";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface PasswordRevealProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Controlled visibility. */
  visible?: boolean;
  defaultVisible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's PasswordReveal on NSH: the pill Input with an eye toggle that
 * masks/unmasks the text (👁/🙈 glyphs for lucide's Eye/EyeOff).
 */
export function PasswordReveal(props: PasswordRevealProps) {
  const valueState = controlled(() => props.value, props.defaultValue ?? "", props.onValueChange);
  const visibleState = controlled(() => props.visible, props.defaultVisible ?? false, props.onVisibleChange);
  return (
    <View class={cn("flex-row items-start gap-2", props.className)}>
      <View class="flex-1">
        <Input
          label={props.label}
          error={props.error}
          value={valueState.get()}
          onChange={(v) => valueState.set(v)}
          placeholder={props.placeholder ?? "Password"}
          masked={!visibleState.get()}
          disabled={props.disabled}
          accessibilityLabel={props.accessibilityLabel ?? props.label ?? "Password"}
        />
      </View>
      <BaseButton
        accessibilityLabel={visibleState.get() ? "Hide password" : "Show password"}
        disabled={props.disabled}
        onPress={() => visibleState.set(!visibleState.get())}
        class={cn(
          "size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card",
          props.label !== undefined ? "mt-6" : "mt-0",
          "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        )}
      >
        <Text class="text-base">{visibleState.get() ? "🙈" : "👁"}</Text>
      </BaseButton>
    </View>
  );
}
