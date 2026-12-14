import { createMotion, effect, LayoutAnimation, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { SPRING_MORPH } from "../../lib/ease";
import { cn } from "../../lib/utils";

export interface ArcOption {
  id: string;
  label: string;
  glyph?: string;
}

export interface ArcPickerProps {
  options: ArcOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Picker diameter in points. Default: 220 */
  size?: number;
  accessibilityLabel?: string;
  className?: string;
}

function CenterLabel(props: { text: string }) {
  const motion = createMotion({ initial: { opacity: 0, scale: 0.85 } });
  effect(() => {
    void props.text;
    void motion.play("popIn", { spring: SPRING_MORPH, duration: 320 });
  });
  return (
    <Text style={motion.style} class="text-center text-base font-semibold text-foreground">
      {props.text}
    </Text>
  );
}

/**
 * be-ui's ArcPicker on NSH: options ride an arc around a dial; tapping one
 * swings the selection (layout spring) and the center readout pops to the
 * new value. Drag-rotation is the web's; native taps keep every option
 * one press away.
 */
export function ArcPicker(props: ArcPickerProps) {
  const state = controlled(() => props.value, props.defaultValue ?? props.options[0]?.id ?? "", props.onValueChange);
  const size = props.size ?? 220;
  const radius = size / 2 - 26;
  const center = size / 2;
  const selected = () => props.options.find((o) => o.id === state.get()) ?? props.options[0];
  const pick = (id: string) => {
    LayoutAnimation.configureNext({ duration: 300, update: { type: "spring", stiffness: 420, damping: 30 } });
    state.set(id);
  };
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? "Arc picker"}
      style={{ width: size, height: size }}
      class={cn("relative items-center justify-center", props.className)}
    >
      <View class="absolute rounded-full border border-border" style={{ width: radius * 2, height: radius * 2 }} />
      <Each of={props.options} key={(option) => option.id}>
        {(option, index) => {
          const item = option();
          const t = props.options.length <= 1 ? 0.5 : index() / (props.options.length - 1);
          const angle = Math.PI * (0.78 - t * 1.56); // arc across the top
          const x = center + Math.cos(angle) * radius;
          const y = center - Math.sin(angle) * radius;
          const active = () => state.get() === item.id;
          return (
            <View
              role="button"
              accessibilityLabel={item.label}
              onPress={() => pick(item.id)}
              style={{ left: x - 21, top: y - 21 }}
              class={cn(
                "absolute size-[42px] cursor-pointer items-center justify-center rounded-full border transition-all",
                active()
                  ? "scale-115 border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-muted",
              )}
            >
              <Text class={cn("text-sm", active() ? "font-semibold text-primary-foreground" : "font-medium text-foreground")}>
                {item.glyph ?? item.label.slice(0, 1)}
              </Text>
            </View>
          );
        }}
      </Each>
      <View class="items-center gap-1 px-10">
        <CenterLabel text={selected()?.label ?? ""} />
        <Text class="text-[11px] text-muted-foreground">{"tap an option"}</Text>
      </View>
    </View>
  );
}
