import { createAnimatedValue, reduceMotion, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { SPRING_PRESS } from "../../lib/ease";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface BookmarkButtonProps {
  saved?: boolean;
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
  /** Show the "Save"/"Saved" label beside the glyph. Default: false */
  showLabel?: boolean;
  /** What is being saved, for the accessible name ("Save post"). */
  name?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * be-ui's BookmarkButton on NSH: bookmark emoji fills accent while saved,
 * press pops on SPRING_PRESS. The web's lucide Bookmark paths become one
 * glyph here (see PORTING.md on icons).
 */
export function BookmarkButton(props: BookmarkButtonProps) {
  const state = controlled(() => props.saved, props.defaultSaved ?? false, props.onSavedChange);
  const scale = createAnimatedValue(1);
  const label = () => (state.get() ? "Saved" : "Save");
  return (
    <BaseButton
      accessibilityLabel={props.name ? `${label()} ${props.name}` : label()}
      disabled={props.disabled}
      onPress={() => {
        if (!reduceMotion()) {
          scale.set(0.75);
          scale.spring(1, SPRING_PRESS);
        }
        state.set(!state.get());
      }}
      class={cn(
        "h-9 flex-row cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
      style={{ transform: [{ scaleX: scale }, { scaleY: scale }] }}
    >
      <Text class="text-sm" classList={{ "text-accent": state.get(), "text-muted-foreground": !state.get() }}>
        {"🔖"}
      </Text>
      <If when={props.showLabel}>
        <Text class="text-sm font-medium text-foreground">{label()}</Text>
      </If>
    </BaseButton>
  );
}
