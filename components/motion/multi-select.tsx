import { Text, View } from "nsh";
import { Combobox as BaseCombobox } from "nsh/base";
import { cn } from "../../lib/utils";
import type { ComboboxItemData } from "./combobox";

export interface MultiSelectProps {
  items: ComboboxItemData[];
  /** The chosen values. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  cleanable?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's MultiSelect on NSH's base Combobox in multiple mode: pill input,
 * filter-as-you-type panel, rows that stay checked; chosen values are
 * echoed as removable chips by the caller (see the demo).
 */
export function MultiSelect(props: MultiSelectProps) {
  const labels = () =>
    (props.value ?? props.defaultValue ?? [])
      .map((v) => props.items.find((item) => item.value === v)?.label ?? v)
      .join(", ");
  return (
    <View class={cn("w-full gap-1.5", props.className)}>
      <BaseCombobox
        items={props.items.map((item) => ({ value: item.value, title: item.label, disabled: item.disabled }))}
        multiple
        value={props.value}
        defaultValue={props.defaultValue}
        placeholder={props.placeholder}
        cleanable={props.cleanable}
        disabled={props.disabled}
        accessibilityLabel={props.accessibilityLabel}
        onChange={({ value }) => props.onChange?.(value)}
        popupClass="rounded-2xl border border-border bg-background p-2 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)]"
        listClass="gap-0.5"
        itemClass="h-9 flex-row cursor-pointer items-center gap-2 rounded-lg px-3 text-foreground hover:bg-muted focus:bg-muted selected:bg-muted disabled:opacity-40"
        inputClass="h-10 rounded-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        renderItem={(entry) => (
          <View class="flex-row items-center gap-2">
            <Text class="flex-1 text-sm">{entry.title}</Text>
            <Text class="text-xs text-muted-foreground">
              {(props.value ?? []).includes(entry.value) ? "✓" : ""}
            </Text>
          </View>
        )}
      />
      <If when={labels().length > 0}>
        <Text class="text-xs text-muted-foreground">{labels()}</Text>
      </If>
    </View>
  );
}
