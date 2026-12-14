import { createMotion, signal, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { AnimatedNumber } from "./animated-number";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface ClapButtonProps {
  /** Total applause count shown. */
  count?: number;
  defaultCount?: number;
  onCountChange?: (count: number) => void;
  /** Your claps this session. */
  claps?: number;
  defaultClaps?: number;
  onClapsChange?: (claps: number) => void;
  /** Presses allowed per session squish. Default: unlimited */
  maxClaps?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

function FloatOne(props: { label: string }) {
  const motion = createMotion({
    enter: {
      duration: 700,
      keyframes: { opacity: [1, 0], translateY: [0, -26] },
    },
  });
  return (
    <Text style={motion.style} class="text-xs font-semibold text-accent">
      {props.label}
    </Text>
  );
}

/**
 * be-ui's ClapButton on NSH: every press claps — 👏 pops, a "+1" floats up
 * and fades, and the total rolls with AnimatedNumber.
 */
export function ClapButton(props: ClapButtonProps) {
  const total = controlled(() => props.count, props.defaultCount ?? 128, props.onCountChange);
  const mine = controlled(() => props.claps, props.defaultClaps ?? 0, props.onClapsChange);
  const floats = signal<number[]>([]);
  let nextId = 0;
  const press = () => {
    const cap = props.maxClaps ?? Number.POSITIVE_INFINITY;
    if (mine.get() >= cap) return;
    mine.set(mine.get() + 1);
    total.set(total.get() + 1);
    const id = ++nextId;
    floats.update((list) => [...list.slice(-3), id]);
    setTimeout(() => floats.update((list) => list.filter((f) => f !== id)), 720);
  };
  return (
    <View class={cn("relative items-center", props.className)}>
      <View class="pointer-events-none absolute -top-1 flex-row gap-1">
        <Each of={floats()} key={(id) => `${id}`}>
          {(id) => <FloatOne label="+1" />}
        </Each>
      </View>
      <BaseButton
        accessibilityLabel={props.accessibilityLabel ?? "Clap"}
        disabled={props.disabled}
        onPress={press}
        class="h-10 flex-row cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Text class="text-base">{"👏"}</Text>
        <AnimatedNumber value={total.get()} className="text-sm tabular-nums text-foreground" />
      </BaseButton>
    </View>
  );
}
