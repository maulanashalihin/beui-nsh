import { LayoutAnimation, signal, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface CylinderItem {
  id: string;
  label: string;
  color: string;
}

export interface CylinderCarouselProps {
  items: CylinderItem[];
  /** Selected index (controlled). */
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  className?: string;
}

/**
 * be-ui's CylinderCarousel on NSH: cards ride an elliptical drum — the
 * front card full-size, neighbors stepping back and shrinking with
 * depth, wrapping around. Selection springs the drum (layout animation);
 * NSH transform steps have no translateZ, so depth is faked with
 * position + scale + opacity, which reads identically from the front.
 */
export function CylinderCarousel(props: CylinderCarouselProps) {
  const state = controlled(() => props.value, props.defaultValue ?? 0, props.onValueChange);
  const count = Math.max(1, props.items.length);
  const step = (Math.PI * 2) / count;
  const itemW = 132;
  const itemH = 168;
  const R = 150;
  const DEPTH = 44;
  const selected = () => ((state.get() % count) + count) % count;
  const width = signal(360);
  const pick = (index: number) => {
    LayoutAnimation.configureNext({ duration: 520, update: { type: "spring", stiffness: 300, damping: 30, mass: 0.9 } });
    state.set(index);
  };
  return (
    <View class={cn("items-center gap-3", props.className)}>
      <View
        style={{ height: 200 }}
        onLayout={({ bounds }) => width.set(bounds.size.width)}
        class="relative w-full items-center justify-center"
      >
        <Each of={props.items} key={(item) => item.id}>
          {(item, index) => {
            const entry = item();
            return (
              <View
                role="button"
                accessibilityLabel={entry.label}
                onPress={() => pick(index())}
                style={{
                  width: itemW,
                  height: itemH,
                  left:
                    width() / 2 +
                    Math.sin((index() - selected()) * step) * R -
                    itemW / 2,
                  top: -Math.cos((index() - selected()) * step) * DEPTH + DEPTH,
                  transform: [
                    { scaleX: 0.72 + ((Math.cos((index() - selected()) * step) + 1) / 2) * 0.28 },
                    { scaleY: 0.72 + ((Math.cos((index() - selected()) * step) + 1) / 2) * 0.28 },
                  ],
                  opacity: 0.35 + ((Math.cos((index() - selected()) * step) + 1) / 2) * 0.65,
                  zIndex: Math.round(((Math.cos((index() - selected()) * step) + 1) / 2) * 100),
                }}
                class="absolute cursor-pointer items-center justify-center rounded-2xl"
              >
                <View style={{ backgroundColor: entry.color }} class="absolute inset-0 rounded-2xl border border-white/25" />
                <Text class="relative text-sm font-semibold text-white">{entry.label}</Text>
              </View>
            );
          }}
        </Each>
      </View>
      <View class="flex-row items-center gap-2">
        <Each of={props.items} key={(item) => `${item.id}-dot`}>
          {(item, index) => (
            <View
              role="button"
              accessibilityLabel={item().label}
              onPress={() => pick(index())}
              class={cn(
                "size-2.5 cursor-pointer rounded-full transition-all",
                selected() === index() ? "scale-125 bg-primary" : "bg-border-strong",
              )}
            />
          )}
        </Each>
      </View>
      <Text class="text-sm font-medium text-foreground">
        {props.items[selected()]?.label ?? ""}
      </Text>
    </View>
  );
}
