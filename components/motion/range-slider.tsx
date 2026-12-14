import { Text, View } from "nsh";
import { Slider, type SliderValue } from "nsh/base";
import { cn } from "../../lib/utils";

export interface RangeSliderProps {
  /** Label above the track. */
  label?: string;
  /** One value, or [start, end] for a range with two thumbs. */
  value: SliderValue;
  /** Called with the new value while dragging or stepping. */
  onChange: (value: SliderValue) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  /** Formats the value shown beside the label. Default: rounded integer. */
  formatValue?: (value: SliderValue) => string;
  className?: string;
}

const defaultFormat = (value: SliderValue): string =>
  Array.isArray(value)
    ? `${Math.round(value[0])} – ${Math.round(value[1])}`
    : `${Math.round(value)}`;

/**
 * be-ui's range slider on NSH's base Slider: muted rail, primary fill,
 * background thumb with a border. The web's tick marks and fluid/wave
 * variants are separate ports (see PORTING.md).
 */
export function RangeSlider(props: RangeSliderProps) {
  const format = props.formatValue ?? defaultFormat;
  return (
    <View class={cn("gap-1.5", props.className)}>
      <If when={props.label !== undefined}>
        <View class="flex-row items-center justify-between">
          <Text class="text-sm font-medium text-foreground">{props.label ?? ""}</Text>
          <Text class="text-sm tabular-nums text-muted-foreground">{format(props.value)}</Text>
        </View>
      </If>
      <Slider
        value={props.value}
        min={props.min}
        max={props.max}
        step={props.step}
        disabled={props.disabled}
        accessibilityLabel={props.label}
        onChange={({ value }) => props.onChange(value)}
        trackClass="h-6 cursor-grab justify-center active:cursor-grabbing disabled:cursor-not-allowed"
        indicatorClass="h-1.5 rounded-full bg-muted"
        rangeClass="h-full rounded-full bg-primary"
        thumbClass="size-4 cursor-grab rounded-full border border-border bg-background shadow-sm active:cursor-grabbing"
      />
    </View>
  );
}
