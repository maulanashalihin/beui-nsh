import { createMotion, signal, View, type JSX } from "nsh";
import { SPRING_MOUSE } from "../../lib/ease";
import { cn } from "../../lib/utils";

export interface TiltCardProps {
  children?: JSX.Element;
  /** Max tilt in degrees. Default: 8 */
  max?: number;
  /** Soft sheen overlay. Default: true */
  glare?: boolean;
  className?: string;
}

/**
 * be-ui's TiltCard on NSH: pointer position tilts the card in 3D on
 * SPRING_MOUSE (rotateX/rotateY channels), with an optional sheen.
 * Pointer affordance — touch rests flat.
 */
export function TiltCard(props: TiltCardProps) {
  const motion = createMotion();
  const size = signal({ width: 320, height: 200 });
  const max = props.max ?? 8;
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  return (
    <View
      onLayout={({ bounds }) => size.set({ width: bounds.size.width, height: bounds.size.height })}
      onMouseMove={(e) => {
        const { width, height } = size();
        const ry = clamp((e.position.x / Math.max(1, width) - 0.5) * 2 * max, -max, max);
        const rx = clamp(-(e.position.y / Math.max(1, height) - 0.5) * 2 * max, -max, max);
        motion.rotateX.spring(rx, SPRING_MOUSE);
        motion.rotateY.spring(ry, SPRING_MOUSE);
      }}
      onMouseLeave={() => {
        motion.rotateX.spring(0, SPRING_MOUSE);
        motion.rotateY.spring(0, SPRING_MOUSE);
      }}
      style={{ transform: [{ perspective: 800 }, ...motion.transform] }}
      class={cn("overflow-hidden rounded-3xl border border-border bg-card", props.className)}
    >
      {props.children}
      {props.glare !== false ? (
        <View class="pointer-events-none absolute inset-0 rounded-3xl bg-white/5" />
      ) : null}
    </View>
  );
}
