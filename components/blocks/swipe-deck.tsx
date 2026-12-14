import { createAnimatedValue, LayoutAnimation, signal, Text, View, type JSX } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { cn } from "../../lib/utils";

export interface SwipeDeckProps {
  items: string[];
  /** Card content per item id. */
  renderCard: (id: string) => JSX.Element;
  onSwipe?: (id: string, direction: "left" | "right") => void;
  onUndo?: (id: string) => void;
  /** Drag distance that commits the swipe. Default: 110 */
  threshold?: number;
  className?: string;
}

/**
 * be-ui's SwipeDeck on NSH: the top card rides your finger on a native
 * pan value, tilting with velocity; past the threshold it flies off and
 * the deck advances (undo brings the last card back).
 */
export function SwipeDeck(props: SwipeDeckProps) {
  const index = signal(0);
  const history = signal<{ id: string; direction: "left" | "right" }[]>([]);
  const dragX = createAnimatedValue(0);
  const threshold = props.threshold ?? 110;

  const current = () => props.items[index()] as string | undefined;
  const next = () => props.items[index() + 1] as string | undefined;
  const gone = (dir: "left" | "right") => {
    const id = current();
    if (!id) return;
    history.update((list) => [...list.slice(-9), { id, direction: dir }]);
    props.onSwipe?.(id, dir);
    dragX.set(0);
    LayoutAnimation.easeInEaseOut();
    index.update((n) => n + 1);
  };
  const undo = () => {
    const last = history()[history().length - 1];
    if (!last) return;
    history.update((list) => list.slice(0, -1));
    LayoutAnimation.easeInEaseOut();
    index.update((n) => Math.max(0, n - 1));
    dragX.set(0);
    props.onUndo?.(last.id);
  };

  const tilt = dragX.interpolate({ inputRange: [-260, 260], outputRange: ["-14deg", "14deg"] });
  const stampOpacity = (dir: "left" | "right") =>
    dragX.interpolate({
      inputRange: dir === "right" ? [30, 110] : [-110, -30],
      outputRange: [0, 1],
    });

  return (
    <View class={cn("w-full max-w-80 items-center gap-3", props.className)}>
      <View style={{ height: 220 }} class="relative w-full items-center justify-center">
        <If when={next() !== undefined}>
          <View class="absolute inset-x-4 top-3 bottom-0 items-center justify-center rounded-3xl border border-border bg-muted opacity-70">
            <Text class="text-sm text-muted-foreground">{next()}</Text>
          </View>
        </If>
        <If when={current() !== undefined}>
          <View
            pan={{ x: dragX }}
            onPanEnd={(e) => {
              if (e.translation.x > threshold || e.velocity.x > 900) gone("right");
              else if (e.translation.x < -threshold || e.velocity.x < -900) gone("left");
              else dragX.spring(0, { stiffness: 380, damping: 26 });
            }}
            style={{ transform: [{ translateX: dragX }, { rotate: tilt }] }}
            class="absolute inset-x-0 top-0 h-full cursor-grab active:cursor-grabbing"
          >
            <View class="absolute inset-0 overflow-hidden rounded-3xl border border-border bg-card shadow-md">
              {props.renderCard(current() as string)}
            </View>
            <View
              style={{ opacity: stampOpacity("right") }}
              class="pointer-events-none absolute top-4 right-4 rounded-xl border-2 border-success px-3 py-1"
            >
              <Text class="text-sm font-bold text-success">{"LIKE"}</Text>
            </View>
            <View
              style={{ opacity: stampOpacity("left") }}
              class="pointer-events-none absolute top-4 left-4 rounded-xl border-2 border-destructive px-3 py-1"
            >
              <Text class="text-sm font-bold text-destructive">{"NOPE"}</Text>
            </View>
          </View>
        </If>
        <If when={current() === undefined}>
          <Text class="text-sm text-muted-foreground">Deck finished.</Text>
        </If>
      </View>
      <View class="flex-row items-center gap-3">
        <BaseButton
          accessibilityLabel="Pass"
          onPress={() => gone("left")}
          class="size-12 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-lg text-destructive hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Text class="text-lg text-destructive">{"×"}</Text>
        </BaseButton>
        <BaseButton
          accessibilityLabel="Undo"
          disabled={history().length === 0}
          onPress={undo}
          class="size-12 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-base text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Text>↩</Text>
        </BaseButton>
        <BaseButton
          accessibilityLabel="Like"
          onPress={() => gone("right")}
          class="size-12 cursor-pointer items-center justify-center rounded-full bg-primary text-lg text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Text class="text-lg text-primary-foreground">{"♥"}</Text>
        </BaseButton>
      </View>
    </View>
  );
}
