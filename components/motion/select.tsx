import { Text, View } from "nsh";
import { Select as BaseSelect } from "nsh/base";
import { cn } from "../../lib/utils";

export interface SelectItemData {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  items: SelectItemData[];
  /** The chosen item's value; null for none. */
  value?: string | null;
  /** Called with the chosen value, or null when cleared. */
  onChange?: (value: string | null) => void;
  placeholder?: string;
  /** A search field above the items. Default: false */
  searchable?: boolean;
  /** A clear button while an item is chosen. Default: false */
  cleanable?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's Select on NSH's base Select: pill trigger showing the chosen
 * label, floating panel (rounded-2xl, hairline border, panel shadow) with
 * rounded-lg rows — the brand system's floating-panel recipe. The web's
 * morph variant (trigger grows into its panel) is a later port.
 */
export function Select(props: SelectProps) {
  const currentLabel = () => {
    const found = props.items.find((item) => item.value === props.value);
    return found ? found.label : (props.placeholder ?? "Choose…");
  };
  const chosen = () => props.items.some((item) => item.value === props.value);
  return (
    <BaseSelect
      items={props.items.map((item) => ({
        value: item.value,
        title: item.label,
        disabled: item.disabled,
      }))}
      value={props.value}
      placeholder={props.placeholder}
      searchable={props.searchable}
      cleanable={props.cleanable}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel}
      onChange={({ value }) => props.onChange?.(value)}
      popupClass="rounded-2xl border border-border bg-background p-2 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)]"
      listClass="gap-0.5"
      itemClass="h-8 flex-row items-center rounded-lg px-3 text-foreground selected:bg-primary selected:text-primary-foreground focus:bg-muted disabled:opacity-40"
      trigger={
        <View
          class={cn(
            "h-10 flex-row cursor-pointer items-center justify-between rounded-full border border-border bg-background px-4 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            props.className,
          )}
        >
          <Text
            class={cn("text-sm", chosen() ? "text-foreground" : "text-muted-foreground")}
          >
            {currentLabel()}
          </Text>
          <Text class="text-sm text-muted-foreground">{"⌄"}</Text>
        </View>
      }
    />
  );
}
