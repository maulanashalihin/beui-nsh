import { createMotion, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { SPRING_LAYOUT } from "../../lib/ease";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface BloomMenuItem {
  id: string;
  glyph: string;
  label: string;
}

export interface BloomMenuProps {
  items: BloomMenuItem[];
  onSelect?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Bloom radius in points. Default: 92 */
  radius?: number;
  className?: string;
}

function BloomButton(props: { item: BloomMenuItem; index: number; total: number; radius: number; onPress: () => void }) {
  const motion = createMotion({ enter: "popIn", spring: SPRING_LAYOUT, delay: props.index * 55, duration: 380 });
  const t = props.total <= 1 ? 0.5 : props.index / (props.total - 1);
  const angle = Math.PI * (0.82 - t * 1.64);
  const x = Math.cos(angle) * props.radius;
  const y = -Math.sin(angle) * props.radius;
  return (
    <BaseButton
      accessibilityLabel={props.item.label}
      onPress={props.onPress}
      style={{
        left: 130 + x - 26,
        top: 115 + y - 26,
        opacity: motion.opacity,
        transform: [...motion.transform],
        zIndex: 10,
      }}
      class="absolute size-[52px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full border border-border bg-card shadow-md hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Text class="text-base text-foreground">{props.item.glyph}</Text>
      <Text class="text-[8px] text-muted-foreground">{props.item.label}</Text>
    </BaseButton>
  );
}

/**
 * be-ui's BloomMenu on NSH: the center button blooms its actions along
 * an arc, each popping in with a stagger on SPRING_LAYOUT; pressing the
 * backdrop or the center folds them away.
 */
export function BloomMenu(props: BloomMenuProps) {
  const state = controlled(() => props.open, props.defaultOpen ?? false, props.onOpenChange);
  const open = () => state.get();
  const radius = props.radius ?? 92;
  return (
    <View class={cn("relative items-center justify-center", props.className)} style={{ width: 260, height: 230 }}>
      <If when={open()}>
        <View
          role="button"
          accessibilityLabel="Close menu"
          onPress={() => state.set(false)}
          class="absolute inset-0 cursor-pointer"
        />
        <Each of={props.items} key={(item) => item.id}>
          {(item, index) => (
            <BloomButton
              item={item()}
              index={index()}
              total={props.items.length}
              radius={radius}
              onPress={() => {
                props.onSelect?.(item().id);
                state.set(false);
              }}
            />
          )}
        </Each>
      </If>
      <BaseButton
        accessibilityLabel={open() ? "Close actions" : "Open actions"}
        onPress={() => state.set(!open())}
        class={cn(
          "z-20 size-14 cursor-pointer items-center justify-center rounded-full shadow-md transition-colors",
          "focus-visible:ring-2 focus-visible:ring-ring",
          open() ? "bg-muted text-foreground" : "bg-primary text-primary-foreground hover:bg-primary/90",
        )}
      >
        <Text class={cn("text-xl font-medium", open() ? "rotate-45 text-foreground" : "text-primary-foreground")}>
          {"+"}
        </Text>
      </BaseButton>
    </View>
  );
}
