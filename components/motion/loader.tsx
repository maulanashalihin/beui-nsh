import { effect, reduceMotion, signal, Text, View } from "nsh";
import { cn } from "../../lib/utils";

export type LoaderVariant =
  | "spinner"
  | "dots"
  | "bars"
  | "percent"
  | "ascii"
  | "ascii-line"
  | "ascii-braille"
  | "ascii-blocks"
  | "ascii-bounce";

export interface LoaderProps {
  /** Which animation to render. Default: "spinner" */
  variant?: LoaderVariant;
  /** Base square size in points. Default: 32 */
  size?: number;
  /** Seconds per animation cycle. Default: 1 */
  speed?: number;
  /** Accessible label announced to screen readers. Default: "Loading" */
  label?: string;
  className?: string;
}

const ASCII_SETS: Record<string, string[]> = {
  ascii: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"],
  "ascii-line": ["|", "/", "-", "\\"],
  "ascii-braille": ["⣾", "⣽", "⣻", "⢿", "⡿", "⣟", "⣯", "⣷"],
  "ascii-blocks": ["▁", "▂", "▃", "▄", "▅", "▆", "▇", "█", "▇", "▆", "▅", "▄", "▃", "▂"],
  "ascii-bounce": ["⠁", "⠂", "⠄", "⡀", "⢀", "⠠", "⠐", "⠈"],
};

/**
 * be-ui's Loader on NSH: spinner, dots, bars, percent and the terminal
 * frame sets cycle with a timer signal; reduced motion settles each to a
 * calm stated frame. The web's canvas variants (comet, helix, metaballs,
 * dither, newton, scramble, dot-matrix, morph) land with the Canvas batch.
 */
export function Loader(props: LoaderProps) {
  const variant = props.variant ?? "spinner";
  const size = props.size ?? 32;
  const frame = signal(0);
  const reduced = reduceMotion();

  effect(() => {
    if (reduced) return;
    if (variant === "percent") {
      const id = setInterval(() => frame.update((n) => (n + 1) % 101), 30);
      return () => clearInterval(id);
    }
    const set = ASCII_SETS[variant];
    if (set) {
      const id = setInterval(
        () => frame.update((n) => (n + 1) % set.length),
        Math.round(120 / (props.speed ?? 1)),
      );
      return () => clearInterval(id);
    }
    return undefined;
  });

  if (variant === "dots") {
    const dot = Math.max(4, Math.round(size / 4));
    return (
      <View
        accessibilityLabel={props.label ?? "Loading"}
        class={cn("flex-row items-end gap-1", props.className)}
      >
        {[0, 1, 2].map((i) => (
          <View
            style={{
              width: dot,
              height: dot,
              borderRadius: dot / 2,
              animationDelay: i * 150,
              animationDuration: 900 / (props.speed ?? 1),
            }}
            class={`bg-foreground ${reduced ? "opacity-60" : "animate-bounce"}`}
          />
        ))}
      </View>
    );
  }

  if (variant === "bars") {
    return (
      <View
        accessibilityLabel={props.label ?? "Loading"}
        class={cn("flex-row items-end gap-1", props.className)}
      >
        {[0, 1, 2, 3].map((i) => (
          <View
            style={{ width: 4, height: size, animationDelay: i * 120 }}
            class={`w-1 rounded-full bg-foreground ${reduced ? "opacity-50" : "animate-pulse"}`}
          />
        ))}
      </View>
    );
  }

  if (variant === "percent") {
    return (
      <View accessibilityLabel={props.label ?? "Loading"} class={props.className}>
        <Text class="font-mono text-sm tabular-nums text-foreground">
          {`${reduced ? 100 : frame()}%`}
        </Text>
      </View>
    );
  }

  const set = ASCII_SETS[variant];
  if (set) {
    return (
      <View accessibilityLabel={props.label ?? "Loading"} class={props.className}>
        <Text style={{ fontSize: size * 0.7 }} class="font-mono text-foreground">
          {reduced ? set[0] : set[frame() % set.length]}
        </Text>
      </View>
    );
  }

  return (
    <View
      accessibilityLabel={props.label ?? "Loading"}
      style={{ width: size, height: size }}
      class={cn(
        "rounded-full border-2 border-muted border-t-foreground",
        reduced ? "opacity-60" : "animate-spin",
        props.className,
      )}
    />
  );
}

/** A pulsing placeholder block (the web's skeleton primitive). */
export function Skeleton(props: { className?: string }) {
  return (
    <View
      class={cn(
        "rounded-xl bg-muted",
        reduceMotion() ? undefined : "animate-pulse",
        props.className,
      )}
    />
  );
}
