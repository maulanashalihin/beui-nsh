import { signal, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { cn } from "../../lib/utils";

export interface DeleteButtonProps {
  /** Called once the confirmed delete runs. */
  onDelete: () => void;
  disabled?: boolean;
  /** Milliseconds the confirm state holds before reverting. Default: 2600 */
  timeout?: number;
  className?: string;
}

/**
 * be-ui's DeleteButton on NSH: press once arms "Sure?" (destructive fill),
 * press again deletes and shows a check, then reverts. The web's morphing
 * trash icon becomes the label swap here.
 */
export function DeleteButton(props: DeleteButtonProps) {
  const phase = signal<"idle" | "confirm" | "done">("idle");
  let timer: number | undefined;
  const arm = (next: "confirm" | "done" | "idle", ms: number) => {
    phase.set(next);
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => phase.set("idle"), ms);
  };
  return (
    <BaseButton
      accessibilityLabel={phase() === "confirm" ? "Confirm delete" : "Delete"}
      disabled={props.disabled}
      onPress={() => {
        if (phase() === "idle") arm("confirm", props.timeout ?? 2600);
        else if (phase() === "confirm") {
          props.onDelete();
          arm("done", 1400);
        }
      }}
      class={cn(
        "h-9 flex-row cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        phase() === "done"
          ? "bg-success text-white"
          : phase() === "confirm"
            ? "bg-destructive text-white"
            : "border border-border bg-card text-destructive hover:bg-destructive/10",
        props.className,
      )}
    >
      <Text class="text-sm font-medium">
        {phase() === "done" ? "✓ Deleted" : phase() === "confirm" ? "Tap again to delete" : "🗑 Delete"}
      </Text>
    </BaseButton>
  );
}
