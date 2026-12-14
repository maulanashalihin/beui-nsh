import { effect, LayoutAnimation, Text, View } from "nsh";
import { Button } from "../motion/button";
import { SPRING_MORPH } from "../../lib/ease";
import { cn } from "../../lib/utils";

export type DynamicIslandState = "idle" | "compact" | "expanded";

export interface DynamicIslandProps {
  state: DynamicIslandState;
  /** Compact-state label, e.g. a timer "04:12". */
  compactLabel?: string;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

const SPRING_PHASE = { type: "spring", stiffness: SPRING_MORPH.stiffness, damping: SPRING_MORPH.damping, mass: SPRING_MORPH.mass } as const;

/**
 * be-ui's DynamicIsland block on NSH: the black pill morphs idle →
 * compact → expanded on SPRING_MORPH, driven by a layout spring on every
 * state change; content cross-fades through the morph.
 */
export function DynamicIsland(props: DynamicIslandProps) {
  let last: DynamicIslandState | undefined;
  effect(() => {
    const next = props.state;
    if (last !== undefined && last !== next) {
      LayoutAnimation.configureNext({ duration: 460, update: SPRING_PHASE, create: { type: "easeOut", property: "opacity" }, delete: { type: "easeIn", property: "opacity" } });
    }
    last = next;
  });
  const state = () => props.state;
  return (
    <View
      accessibilityLabel={state() === "expanded" ? props.title : props.compactLabel}
      class={cn(
        "overflow-hidden rounded-full bg-foreground text-background transition-none",
        state() === "idle" && "h-9 w-40",
        state() === "compact" && "h-11 w-64",
        state() === "expanded" && "min-h-24 w-80 rounded-[2rem]",
        props.className,
      )}
    >
      <If when={state() === "idle"}>
        <View class="h-9 flex-row items-center justify-between px-4">
          <View class="size-2 rounded-full bg-background/70" />
          <View class="size-2 rounded-full bg-background/40" />
        </View>
      </If>
      <If when={state() === "compact"}>
        <View class="h-11 flex-row items-center justify-between px-5">
          <Text class="text-sm font-medium text-background">{props.compactLabel ?? "Timer"}</Text>
          <View class="flex-row items-end gap-1">
            <View class="w-1 animate-pulse rounded-full bg-background" style={{ height: 8 }} />
            <View class="w-1 animate-pulse rounded-full bg-background" style={{ height: 14, animationDelay: 150 }} />
            <View class="w-1 animate-pulse rounded-full bg-background" style={{ height: 10, animationDelay: 300 }} />
          </View>
        </View>
      </If>
      <If when={state() === "expanded"}>
        <View class="gap-2 px-5 py-4">
          <Text class="text-sm font-semibold text-background">{props.title ?? "Now playing"}</Text>
          {props.description ? <Text class="text-sm text-background/70">{props.description}</Text> : null}
          {props.actionLabel ? (
            <View class="pt-1">
              <Button size="sm" onPress={props.onAction}>
                <Text>{props.actionLabel}</Text>
              </Button>
            </View>
          ) : null}
        </View>
      </If>
    </View>
  );
}
