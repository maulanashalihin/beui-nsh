import { createAnimatedValue, effect, signal, View, type JSX } from "nsh";
import { cn } from "../../lib/utils";

export interface ClickBurstProps {
  /** Press target this wraps; the burst plays where it is pressed. */
  children?: JSX.Element;
  /** Burst dots around the ring. Default: 8 */
  count?: number;
  /** Dots travel this far. Default: 34 */
  spread?: number;
  className?: string;
}

function Burst(props: { spread: number; count: number; id: number }) {
  const progress = createAnimatedValue(0);
  effect(() => {
    void props.id;
    progress.set(0);
    void progress.timing(1, { duration: 520, easing: "easeOut" });
  });
  const ringScale = progress.interpolate({ inputRange: [0, 1], outputRange: [0.25, 1.9] });
  const fade = progress.interpolate({ inputRange: [0, 1], outputRange: [0.9, 0] });
  const ringOpacity = progress.interpolate({ inputRange: [0, 0.8], outputRange: [0.9, 0] });
  void fade;
  const dots = Array.from({ length: props.count }, (_, i) => {
    const angle = (i / props.count) * Math.PI * 2;
    const travel = progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, props.spread],
    });
    return { x: Math.cos(angle), y: Math.sin(angle), travel };
  });
  return (
    <View class="pointer-events-none absolute inset-0 items-center justify-center">
      <View
        style={{
          opacity: ringOpacity,
          transform: [{ scaleX: ringScale }, { scaleY: ringScale }],
        }}
        class="size-10 rounded-full border-2 border-primary"
      />
      {dots.map((dot) => (
        <View
          style={{
            opacity: ringOpacity,
            transform: [
              { translateX: dot.travel.interpolate({ inputRange: [0, props.spread], outputRange: [0, props.spread * dot.x] }) },
              { translateY: dot.travel.interpolate({ inputRange: [0, props.spread], outputRange: [0, props.spread * dot.y] }) },
            ],
          }}
          class="absolute size-1.5 rounded-full bg-primary"
        />
      ))}
    </View>
  );
}

/**
 * be-ui's ClickBurst on NSH: press the wrapped control and a ring expands
 * while dots scatter (native animated values, no JS per frame).
 */
export function ClickBurst(props: ClickBurstProps) {
  const burst = signal(0);
  let timer: number | undefined;
  return (
    <View
      onPress={() => {
        burst.update((n) => n + 1);
        if (timer !== undefined) clearTimeout(timer);
        timer = setTimeout(() => burst.set(0), 560);
      }}
      class={cn("relative shrink-0", props.className)}
    >
      {props.children}
      <If when={burst() > 0}>
        <Burst id={burst()} spread={props.spread ?? 34} count={props.count ?? 8} />
      </If>
    </View>
  );
}
