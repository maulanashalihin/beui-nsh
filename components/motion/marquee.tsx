import { createAnimatedValue, effect, signal, View, type JSX } from "nsh";
import { cn } from "../../lib/utils";

export interface MarqueeProps {
  children?: JSX.Element;
  /** Seconds per loop. Default: 24 */
  duration?: number;
  /** Run right-to-left (default) or left-to-right. */
  reverse?: boolean;
  /** Pause while the pointer rests on it (desktop/web). Default: false */
  pauseOnHover?: boolean;
  gap?: number;
  className?: string;
}

/**
 * be-ui's Marquee on NSH: the row is duplicated and an animated value
 * loops its translation by exactly half the measured content width —
 * seamless at any content size, native on the UI thread.
 */
export function Marquee(props: MarqueeProps) {
  const progress = createAnimatedValue(0);
  const half = signal(0);
  const hovering = signal(false);
  const duration = (props.duration ?? 24) * 1000;

  effect(() => {
    const w = half();
    if (w <= 0) return undefined;
    if (props.pauseOnHover && hovering()) {
      progress.stop();
      return undefined;
    }
    if (props.reverse) progress.set(-w);
    void progress.keyframes([props.reverse ? -w : 0, props.reverse ? 0 : -w], {
      duration,
      easing: "linear",
      iterations: "infinite",
    });
    return () => {
      progress.stop();
    };
  });

  return (
    <View
      onMouseEnter={props.pauseOnHover ? () => hovering.set(true) : undefined}
      onMouseLeave={props.pauseOnHover ? () => hovering.set(false) : undefined}
      class={cn("w-full overflow-hidden", props.className)}
    >
      <View
        onLayout={({ bounds }) => half.set(bounds.size.width / 2)}
        style={{
          transform: [{ translateX: progress }],
          gap: props.gap ?? 24,
        }}
        class="flex-row"
      >
        {props.children}
        {props.children}
      </View>
    </View>
  );
}
