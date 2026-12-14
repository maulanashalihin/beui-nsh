import { signal, Text, View, type JSX } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface BeforeAfterSliderProps {
  /** Layer shown on the left of the handle. */
  before: JSX.Element;
  /** Layer shown on the right of the handle. */
  after: JSX.Element;
  /** Split position 0..100 (percent from the left). */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  showLabels?: boolean;
  beforeLabel?: string;
  afterLabel?: string;
  disabled?: boolean;
  /** Component height in points. Default: 220 */
  height?: number;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's BeforeAfterSlider on NSH: drag (or tap) anywhere on the frame to
 * move the split; the before layer clips to the handle, the labels tag
 * each side. Gesture state comes from the responder system.
 */
export function BeforeAfterSlider(props: BeforeAfterSliderProps) {
  const state = controlled(() => props.value, props.defaultValue ?? 50, props.onValueChange);
  const width = signal(320);
  const split = () => Math.max(0, Math.min(100, state.get()));
  const setFromX = (x: number) => {
    if (props.disabled) return;
    state.set(Math.max(0, Math.min(100, (x / Math.max(1, width())) * 100)));
  };
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? "Before and after"}
      onLayout={({ bounds }) => width.set(bounds.size.width)}
      onResponderMove={(e) => setFromX(e.locationX)}
      onMoveShouldSetResponder={() => !props.disabled}
      onPressDown={(e) => setFromX(e.position.x)}
      style={{ height: props.height ?? 220 }}
      class={cn("relative w-full overflow-hidden rounded-2xl border border-border", props.className)}
    >
      <View class="absolute inset-0">{props.after}</View>
      <View
        style={{ width: `${split()}%` }}
        class="absolute inset-y-0 left-0 overflow-hidden"
      >
        <View style={{ width: width() }} class="absolute inset-y-0 left-0">
          {props.before}
        </View>
      </View>
      <View
        style={{ left: `${split()}%`, marginLeft: -17 }}
        class="absolute inset-y-0 w-[34px] items-center justify-center"
      >
        <View class="h-full w-0.5 bg-white shadow-md" />
        <View class="absolute size-9 items-center justify-center rounded-full bg-white shadow-md">
          <Text class="text-xs font-semibold text-foreground">{"‹›"}</Text>
        </View>
      </View>
      <If when={props.showLabels !== false}>
        <View class="absolute top-2.5 left-2.5 rounded-full bg-black/50 px-2.5 py-1">
          <Text class="text-[11px] font-medium text-white">{props.beforeLabel ?? "Before"}</Text>
        </View>
        <View class="absolute top-2.5 right-2.5 rounded-full bg-black/50 px-2.5 py-1">
          <Text class="text-[11px] font-medium text-white">{props.afterLabel ?? "After"}</Text>
        </View>
      </If>
    </View>
  );
}
