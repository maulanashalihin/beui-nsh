import { Text, View } from "nsh";
import { OtpInput as BaseOtpInput } from "nsh/base";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface OtpInputProps {
  /** Number of cells. Default: 6 */
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called when every cell is filled. */
  onComplete?: (value: string) => void;
  masked?: boolean;
  disabled?: boolean;
  /** Gap after this many cells (e.g. 3 → "123 · 456" grouping). */
  groupAt?: number;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's OTP input block on NSH's base OtpInput: pill cells (brand rule),
 * system autofill, paste support and completion reporting built in.
 */
export function OtpInput(props: OtpInputProps) {
  const state = controlled(() => props.value, props.defaultValue ?? "", props.onChange);
  return (
    <View class={cn("gap-2", props.className)}>
      <BaseOtpInput
        length={props.length ?? 6}
        value={state.get()}
        masked={props.masked}
        disabled={props.disabled}
        groups={props.groupAt}
        accessibilityLabel={props.accessibilityLabel ?? "One-time code"}
        onChange={({ value }) => state.set(value)}
        onComplete={({ value }) => props.onComplete?.(value)}
        cellClass="size-11 items-center justify-center rounded-full border border-border bg-background text-base font-medium text-foreground focus:border-border-strong focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        groupClass="flex-row gap-1"
      />
      <Text class="font-mono text-xs text-muted-foreground">{state.get() || "…"}</Text>
    </View>
  );
}
