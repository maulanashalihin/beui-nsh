import { effect, LayoutAnimation, Text, View } from "nsh";
import { Button } from "../motion/button";
import { cn } from "../../lib/utils";

export interface ContextSegment {
  key: string;
  label: string;
  tokens: number;
}

export interface ContextMeterProps {
  segments: ContextSegment[];
  /** Context window size in tokens. */
  limit: number;
  /** Show the Compact button at/above this fill (0..1). Default: 0.85 */
  warnAt?: number;
  /** Called when Compact is pressed; shrink segments yourself. */
  onCompact?: () => void;
  compacting?: boolean;
  formatTokens?: (n: number) => string;
  className?: string;
}

const COLORS = ["bg-accent", "bg-success", "bg-warning", "bg-destructive", "bg-primary", "bg-muted-foreground"];
const DEFAULT_FORMAT = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${n}`;

/**
 * be-ui's ContextMeter on NSH: stacked token bar (segments spring in),
 * breakdown legend, and a Compact action once the window fills past
 * warnAt. Fill color follows usage: neutral, amber, then destructive.
 */
export function ContextMeter(props: ContextMeterProps) {
  const format = props.formatTokens ?? DEFAULT_FORMAT;
  const used = () => props.segments.reduce((sum, s) => sum + s.tokens, 0);
  const fill = () => Math.min(1, used() / Math.max(1, props.limit));
  const warn = () => fill() >= (props.warnAt ?? 0.85);

  effect(() => {
    void props.segments;
    LayoutAnimation.configureNext({ duration: 400, update: { type: "spring", stiffness: 320, damping: 30 } });
  });

  return (
    <View class={cn("w-full gap-2 rounded-2xl border border-border bg-card p-3.5", props.className)}>
      <View class="flex-row items-center justify-between">
        <Text class="text-sm font-medium text-foreground">Context</Text>
        <Text class="text-xs tabular-nums text-muted-foreground">
          {`${format(used())} / ${format(props.limit)}`}
        </Text>
      </View>
      <View class="h-2.5 flex-row overflow-hidden rounded-full bg-muted">
        <Each of={props.segments} key={(segment) => segment.key}>
          {(segment, index) => (
            <View
              style={{ width: `${(segment().tokens / Math.max(1, props.limit)) * 100}%` }}
              class={cn("h-full", COLORS[index() % COLORS.length])}
            />
          )}
        </Each>
      </View>
      <View class="gap-1">
        <Each of={props.segments} key={(segment) => segment.key}>
          {(segment, index) => (
            <View class="flex-row items-center gap-2">
              <View class={cn("size-2 rounded-full", COLORS[index() % COLORS.length])} />
              <Text class="flex-1 text-xs text-foreground">{segment().label}</Text>
              <Text class="text-xs tabular-nums text-muted-foreground">{format(segment().tokens)}</Text>
            </View>
          )}
        </Each>
      </View>
      <If when={warn()}>
        <View class="flex-row items-center justify-between pt-1">
          <Text class="text-xs text-warning">Almost full</Text>
          <Button size="sm" variant="secondary" busy={props.compacting} onPress={props.onCompact}>
            <Text>Compact</Text>
          </Button>
        </View>
      </If>
    </View>
  );
}
