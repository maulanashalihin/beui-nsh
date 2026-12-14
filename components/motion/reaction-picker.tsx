import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface ReactionPickerProps {
  /** Emoji choices, in order. */
  reactions?: string[];
  /** The chosen reaction; null for none. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** Show a count beside each reaction instead of the bare glyph. */
  showCounts?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

const DEFAULT_REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🎉"];

/**
 * be-ui's ReactionPicker on NSH: a pill row of reactions; the chosen one
 * lifts on a primary tint, pressing it again clears (as the web toggles).
 */
export function ReactionPicker(props: ReactionPickerProps) {
  const state = controlled<string | null>(
    () => props.value,
    props.defaultValue ?? null,
    props.onValueChange,
  );
  const reactions = props.reactions ?? DEFAULT_REACTIONS;
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? "Reactions"}
      class={cn("flex-row flex-wrap items-center gap-1 rounded-full border border-border bg-card p-1", props.className)}
    >
      <Each of={reactions} key={(reaction) => reaction}>
        {(reaction) => {
          const glyph = reaction();
          const chosen = () => state.get() === glyph;
          return (
            <BaseButton
              accessibilityLabel={glyph}
              disabled={props.disabled}
              onPress={() => state.set(chosen() ? null : glyph)}
              class={cn(
                "size-9 cursor-pointer items-center justify-center rounded-full transition-transform",
                "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
                chosen() ? "scale-110 bg-primary" : "bg-transparent active:bg-muted",
              )}
            >
              <Text class="text-base">{glyph}</Text>
            </BaseButton>
          );
        }}
      </Each>
    </View>
  );
}
