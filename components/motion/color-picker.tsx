import { Text, View } from "nsh";
import { ColorArea, ColorField, ColorPicker as BaseColorPicker, ColorSlider, ColorSwatch } from "nsh/base";
import { cn } from "../../lib/utils";

export interface ColorPickerProps {
  /** Hex value, e.g. "#17a8c2". */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Quick-pick swatches under the sliders. */
  swatches?: string[];
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

const DEFAULT_SWATCHES = ["#171717", "#767676", "#17a8c2", "#2fae6e", "#d9a521", "#d8453d", "#f7f7f7"];

/**
 * be-ui's ColorPicker on NSH's base ColorPicker parts: saturation/brightness
 * area, hue slider, hex field and swatches — all styled to the brand radii
 * (area rounded-2xl, thumb white-ringed, field pill).
 */
export function ColorPicker(props: ColorPickerProps) {
  return (
    <BaseColorPicker
      value={props.value ?? null}
      defaultValue={props.defaultValue ?? "#17a8c2"}
      format="hex"
      disabled={props.disabled}
      onChange={({ value }) => props.onChange?.(value)}
      class={cn("w-full gap-3", props.className)}
    >
      <ColorArea
        accessibilityLabel="Saturation and brightness"
        panelClass="h-36 w-full rounded-2xl"
        thumbClass="size-5 rounded-full border-2 border-white shadow-md"
      />
      <ColorSlider
        colorSpace="hsl"
        channel="hue"
        accessibilityLabel="Hue"
        trackClass="h-3 rounded-full"
        thumbClass="size-5 rounded-full border-2 border-white shadow-md"
      />
      <View class="flex-row items-center gap-2">
        <ColorField
          format="hex"
          accessibilityLabel="Hex color"
          channel={null}
          colorSpace="rgb"
          class="h-10 flex-1 rounded-full border border-border bg-background px-4 font-mono text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="#17a8c2"
        />
        <If when={(props.swatches ?? DEFAULT_SWATCHES).length > 0}>
          <View class="flex-row gap-1.5">
            <Each of={props.swatches ?? DEFAULT_SWATCHES} key={(c) => c}>
              {(c) => (
                <ColorSwatch
                  color={c()}
                  accessibilityLabel={c()}
                  onPress={({ color }) => props.onChange?.(color)}
                  class="size-8 cursor-pointer rounded-full border border-border"
                />
              )}
            </Each>
          </View>
        </If>
      </View>
      <Text class="font-mono text-xs text-muted-foreground">{props.value ?? props.defaultValue ?? "#17a8c2"}</Text>
    </BaseColorPicker>
  );
}
