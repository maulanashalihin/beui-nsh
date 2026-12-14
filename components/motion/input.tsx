import { Text, View, type KeyboardType } from "nsh";
import { Input as BaseInput } from "nsh/base";
import { cn } from "../../lib/utils";

export interface InputProps {
  /** Label above the field. */
  label?: string;
  /** Error text under the field; also invalidates it. */
  error?: string;
  /** Help text under the field, hidden while `error` shows. */
  hint?: string;
  /** Controlled text. */
  value?: string;
  /** Initial text while uncontrolled. */
  defaultValue?: string;
  /** Called with the new text on every change. */
  onChange?: (value: string) => void;
  placeholder?: string;
  /** "email-address", "password", "number-pad", … (InputHostProps). */
  keyboardType?: KeyboardType;
  /** Hide the text (passwords). */
  masked?: boolean;
  multiline?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  autoFocus?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's Input on NSH's base Input: pill field (rounded-3xl when multiline,
 * per the brand system), label above, error/hint below, focus ring.
 * Keyboard type is the native Input's own vocabulary.
 */
export function Input(props: InputProps) {
  const invalid = props.error !== undefined;
  return (
    <View class={cn("gap-1.5", props.className)}>
      <If when={props.label !== undefined}>
        <Text class="text-xs font-medium text-foreground">{props.label ?? ""}</Text>
      </If>
      <BaseInput
        value={props.value}
        defaultValue={props.defaultValue}
        placeholder={props.placeholder}
        keyboardType={props.keyboardType}
        masked={props.masked}
        multiline={props.multiline}
        disabled={props.disabled}
        readonly={props.readonly}
        autoFocus={props.autoFocus}
        accessibilityLabel={props.accessibilityLabel ?? props.label}
        onChange={({ value }) => props.onChange?.(value)}
        class={cn(
          "border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground",
          "focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
          invalid ? "border-destructive" : "border-border",
          props.multiline ? "min-h-20 rounded-3xl py-3" : "h-10 rounded-full",
        )}
      />
      <If when={invalid}>
        <Text class="text-xs text-destructive">{props.error ?? ""}</Text>
      </If>
      <If when={!invalid && props.hint !== undefined}>
        <Text class="text-xs text-muted-foreground">{props.hint ?? ""}</Text>
      </If>
    </View>
  );
}
