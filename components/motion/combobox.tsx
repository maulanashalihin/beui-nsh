import { Text, View } from "nsh";
import { Combobox as BaseCombobox } from "nsh/base";
import { cn } from "../../lib/utils";

export interface ComboboxItemData {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  items: ComboboxItemData[];
  /** The chosen values. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  /** Allow several picks. Default: false */
  multiple?: boolean;
  cleanable?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

const PANEL =
  "rounded-2xl border border-border bg-background p-2 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)]";
const ROW =
  "group h-9 flex-row cursor-pointer items-center gap-2 rounded-lg px-3 text-foreground hover:bg-muted focus:bg-muted selected:bg-primary selected:text-primary-foreground disabled:opacity-40";

/**
 * be-ui's Combobox on NSH's base Combobox: pill input that filters as you
 * type, brand floating panel with rounded-lg rows. `value` is always an
 * array here (single-select wraps its pick in one place).
 */
export function Combobox(props: ComboboxProps) {
  return (
    <View class={cn("w-full", props.className)}>
      <BaseCombobox
        items={props.items.map((item) => ({ value: item.value, title: item.label, disabled: item.disabled }))}
        multiple={props.multiple ?? false}
        value={props.value}
        defaultValue={props.defaultValue}
        placeholder={props.placeholder}
        cleanable={props.cleanable}
        disabled={props.disabled}
        accessibilityLabel={props.accessibilityLabel}
        onChange={({ value }) => props.onChange?.(value)}
        popupClass={PANEL}
        listClass="gap-0.5"
        itemClass={ROW}
        inputClass="h-10 rounded-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        renderItem={(entry) => (
          <View class="flex-row items-center gap-2">
            <Text class="flex-1 text-sm">{entry.title}</Text>
            <Text class="text-xs text-muted-foreground group-selected:text-primary-foreground">
              {(props.value ?? []).includes(entry.value) ? "✓" : ""}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
