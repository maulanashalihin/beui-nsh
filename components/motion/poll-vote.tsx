import { LayoutAnimation, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface PollVoteProps {
  options: PollOption[];
  /** The voted option's id; null before voting. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's PollVote on NSH: option rows fill to their share after voting,
 * the layout animation gliding every bar to its new width.
 */
export function PollVote(props: PollVoteProps) {
  const state = controlled<string | null>(
    () => props.value,
    props.defaultValue ?? null,
    props.onValueChange,
  );
  const total = () => {
    const voted = state.get();
    return props.options.reduce((sum, o) => sum + o.votes, 0) + (voted ? 1 : 0);
  };
  const pct = (option: PollOption) => {
    const count = option.votes + (state.get() === option.id ? 1 : 0);
    const all = total();
    return all === 0 ? 0 : Math.round((count / all) * 100);
  };
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? "Poll"}
      class={cn("w-full gap-1 rounded-2xl border border-border bg-card p-1", props.className)}
    >
      <Each of={props.options} key={(option) => option.id}>
        {(option) => {
          const item = option();
          const chosen = () => state.get() === item.id;
          return (
            <View
              role="button"
              accessibilityLabel={`${item.label}, ${pct(item)} percent`}
              onPress={props.disabled ? undefined : () => {
                LayoutAnimation.easeInEaseOut();
                state.set(item.id);
              }}
              class={cn(
                "h-10 justify-center overflow-hidden rounded-xl px-3",
                props.disabled ? "opacity-50" : "cursor-pointer active:bg-muted",
              )}
            >
              <If when={state.get() !== null}>
                <View
                  style={{ width: `${pct(item)}%` }}
                  class={cn(
                    "absolute inset-y-0 left-0 transition-all duration-500",
                    chosen() ? "bg-primary/20" : "bg-muted",
                  )}
                />
              </If>
              <View class="flex-row items-center justify-between">
                <Text class="text-sm font-medium text-foreground">
                  {chosen() ? `✓ ${item.label}` : item.label}
                </Text>
                <If when={state.get() !== null}>
                  <Text class="text-sm tabular-nums text-muted-foreground">{`${pct(item)}%`}</Text>
                </If>
              </View>
            </View>
          );
        }}
      </Each>
    </View>
  );
}
