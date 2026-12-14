import { createAnimatedValue, effect, Text, View } from "nsh";
import { cn } from "../../lib/utils";

export type VoiceOrbState = "idle" | "listening" | "speaking" | "thinking";

export interface VoiceOrbProps {
  /** Mic energy 0..1; the orb swells with it. Default: 0.3 */
  level?: number;
  state?: VoiceOrbState;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's VoiceOrb on NSH: layered rings scale with `level` (spring-driven
 * animated values on transforms — layout sizes stay fixed), tinted by
 * state. The web orb is a shader blob; native views fake the same
 * presence with rings + springs.
 */
export function VoiceOrb(props: VoiceOrbProps) {
  const swell = createAnimatedValue(0);
  const state = () => props.state ?? "idle";

  effect(() => {
    void swell.spring(props.level ?? 0.3, { stiffness: 180, damping: 14 });
    return undefined;
  });

  const coreScale = swell.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1.18] });
  const ring1Scale = swell.interpolate({ inputRange: [0, 1], outputRange: [0.82, 1.2] });
  const ring2Scale = swell.interpolate({ inputRange: [0, 1], outputRange: [0.88, 1.26] });

  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? `Voice ${state()}`}
      class={cn("size-44 items-center justify-center", props.className)}
    >
      <View class="pointer-events-none absolute inset-0 items-center justify-center">
        <View
          style={{ transform: [{ scaleX: ring2Scale }, { scaleY: ring2Scale }] }}
          class={cn(
            "size-36 rounded-full",
            state() === "speaking" ? "bg-accent/15" : state() === "listening" ? "bg-accent/10" : "bg-muted",
          )}
        />
      </View>
      <View class="pointer-events-none absolute inset-0 items-center justify-center">
        <View
          style={{ transform: [{ scaleX: ring1Scale }, { scaleY: ring1Scale }] }}
          class={cn(
            "size-28 rounded-full",
            state() === "speaking" ? "bg-accent/25" : state() === "listening" ? "bg-accent/20" : "bg-muted",
          )}
        />
      </View>
      <View
        style={{ transform: [{ scaleX: coreScale }, { scaleY: coreScale }] }}
        class={cn(
          "size-20 items-center justify-center rounded-full",
          state() === "thinking" ? "bg-muted-foreground" : "bg-accent",
        )}
      >
        <If when={state() === "thinking"}>
          <Text class="animate-pulse text-sm text-primary-foreground">{"···"}</Text>
        </If>
      </View>
    </View>
  );
}
