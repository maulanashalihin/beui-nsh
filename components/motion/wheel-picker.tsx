import { Scroll, signal, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface WheelOption {
  id: string;
  label: string;
}

export interface WheelPickerProps {
  options: WheelOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Odd number of visible rows. Default: 5 */
  visibleCount?: number;
  /** Row height. Default: 40 */
  itemHeight?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's WheelPicker on NSH: a snapping wheel — scroll (or tap a row)
 * and the center row settles under the fixed selection band, exactly one
 * row per snap.
 */
export function WheelPicker(props: WheelPickerProps) {
  const state = controlled(() => props.value, props.defaultValue ?? props.options[0]?.id ?? "", props.onValueChange);
  const visible = Math.max(1, props.visibleCount ?? 5);
  const rowH = props.itemHeight ?? 40;
  const centerIndex = signal(Math.max(0, props.options.findIndex((o) => o.id === state.get())));
  const pad = ((visible - 1) / 2) * rowH;
  const pick = (index: number, id: string) => {
    centerIndex.set(index);
    state.set(id);
  };
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? "Picker"}
      style={{ height: visible * rowH }}
      class={cn("relative w-full overflow-hidden rounded-3xl border border-border bg-card", props.className)}
    >
      <Scroll
        snapToInterval={rowH}
        decelerationRate={0.99}
        onScroll={({ offset }) => {
          const index = Math.max(0, Math.min(props.options.length - 1, Math.round(offset.y / rowH)));
          if (index !== centerIndex()) pick(index, props.options[index].id);
        }}
        style={{ flex: 1 }}
      >
        <View style={{ paddingTop: pad, paddingBottom: pad }}>
          <Each of={props.options} key={(option) => option.id}>
            {(option, index) => {
              const item = option();
              return (
                <View
                  role="button"
                  accessibilityLabel={item.label}
                  onPress={() => pick(index(), item.id)}
                  style={{ height: rowH }}
                  class="items-center justify-center"
                >
                  <Text
                    class={cn(
                      "text-base",
                      centerIndex() === index()
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {item.label}
                  </Text>
                </View>
              );
            }}
          </Each>
        </View>
      </Scroll>
      <View class="pointer-events-none absolute inset-x-0 top-0 h-10 bg-background/70" />
      <View class="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-background/70" />
      <View class="pointer-events-none absolute inset-x-3 top-1/2 h-px -translate-y-10 bg-border" />
      <View class="pointer-events-none absolute inset-x-3 top-1/2 h-px translate-y-10 bg-border" />
    </View>
  );
}
