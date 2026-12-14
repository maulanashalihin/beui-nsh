import { Text, type JSX } from "nsh";
import { Checkbox as BaseCheckbox } from "nsh/base";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface TaskCheckProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Task text; struck through once checked. */
  children?: JSX.Element;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's TaskCheck on NSH: the brand Checkbox (rounded-md box, ✓ glyph)
 * beside task text that strikes through and dims when done.
 */
export function TaskCheck(props: TaskCheckProps) {
  const state = controlled(() => props.checked, props.defaultChecked ?? false, props.onCheckedChange);
  const done = () => state.get();
  return (
    <BaseCheckbox
      checked={done()}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel}
      onChange={({ checked }) => state.set(checked)}
      class={cn("flex-row cursor-pointer items-start gap-2.5 disabled:cursor-not-allowed", props.className)}
      indicatorClass="mt-0.5 size-5 shrink-0 items-center justify-center rounded-md border border-border-strong bg-background transition-colors checked:border-primary checked:bg-primary disabled:opacity-50"
      indicator={
        <Text
          class="text-[11px] font-bold text-primary-foreground"
          classList={{ "opacity-0": !props.checked && !done() }}
        >
          {"✓"}
        </Text>
      }
    >
      <Text
        class={cn("flex-1 text-sm", done() ? "text-muted-foreground line-through" : "text-foreground")}
      >
        {props.children}
      </Text>
    </BaseCheckbox>
  );
}
