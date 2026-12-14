import { signal, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { cn } from "../../lib/utils";

export interface DockItemData {
  id: string;
  glyph: string;
  label: string;
}

export interface DockProps {
  items: DockItemData[];
  onAction?: (id: string) => void;
  /** Resting icon size. Default: 48 */
  size?: number;
  className?: string;
}

const GAP = 8;
const PAD = 8;

/**
 * be-ui's Dock on NSH: macOS-style magnification — each icon scales by its
 * distance from the pointer (mouse x over the dock), labels ride the
 * tooltip. Touch rests at base size; magnification is a pointer effect.
 */
export function Dock(props: DockProps) {
  const mouseX = signal(-9999);
  const size = props.size ?? 48;
  const scaleFor = (index: number) => {
    const center = PAD + index * (size + GAP) + size / 2;
    const distance = Math.abs(mouseX() - center);
    const influence = Math.max(0, 1 - distance / (size * 2.2));
    return 1 + influence * 0.55;
  };
  return (
    <View
      accessibilityLabel="Dock"
      onMouseMove={(e) => mouseX.set(e.position.x)}
      onMouseLeave={() => mouseX.set(-9999)}
      class={cn("flex-row items-end self-start rounded-3xl border border-border bg-card/80 p-2 backdrop-blur-md", props.className)}
    >
      <Each of={props.items} key={(item) => item.id}>
        {(item, index) => {
          const entry = item();
          return (
            <BaseButton
              accessibilityLabel={entry.label}
              onPress={() => props.onAction?.(entry.id)}
              style={{
                width: size,
                height: size,
                marginRight: index() === props.items.length - 1 ? 0 : GAP,
                transform: [{ scaleX: scaleFor(index()) }, { scaleY: scaleFor(index()) }],
              }}
              class="cursor-pointer items-center justify-center rounded-2xl bg-muted text-foreground hover:bg-accent/30 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Text class="text-lg">{entry.glyph}</Text>
            </BaseButton>
          );
        }}
      </Each>
    </View>
  );
}
