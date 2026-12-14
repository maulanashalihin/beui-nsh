import { effect, signal, Text, View } from "nsh";
import { TextView } from "nsh/base";
import { Citations, type CitationItem } from "./citations";
import { cn } from "../../lib/utils";

export type StreamingStatus = "streaming" | "done" | "error";
export type StreamingFeedback = "up" | "down" | null;

export interface StreamingResponseProps {
  /** Full answer text; revealed word by word while streaming. */
  text: string;
  status?: StreamingStatus;
  sources?: CitationItem[];
  feedback?: StreamingFeedback;
  defaultFeedback?: StreamingFeedback;
  onFeedbackChange?: (feedback: StreamingFeedback) => void;
  onCopy?: () => void;
  onRetry?: () => void;
  className?: string;
}

/**
 * be-ui's StreamingResponse on NSH: words land as they stream (TextView
 * markdown with the platform caret), then sources and feedback settle in
 * beneath. While `status` is "done" the full text shows at once.
 */
export function StreamingResponse(props: StreamingResponseProps) {
  const words = () => props.text.split(/\s+/).filter(Boolean);
  const shownCount = signal(0);
  const feedback = signal<StreamingFeedback>(props.defaultFeedback ?? null);

  effect(() => {
    const total = words().length;
    if (props.status === "done") {
      shownCount.set(total);
      return undefined;
    }
    if (shownCount() >= total) return undefined;
    const id = setInterval(() => {
      shownCount.update((n) => Math.min(total, n + 2));
    }, 45);
    return () => clearInterval(id);
  });

  const shownText = () => words().slice(0, shownCount()).join(" ");
  const streaming = () => (props.status ?? "streaming") === "streaming" && shownCount() < words().length;
  const currentFeedback = () => props.feedback ?? feedback();

  return (
    <View class={cn("w-full gap-2.5", props.className)}>
      <TextView
        markdown={shownText()}
        streamingCaret={streaming() ? <Text class="animate-pulse text-accent">{"▌"}</Text> : undefined}
        selectable
      />
      <If when={(props.sources ?? []).length > 0}>
        <Citations citations={props.sources ?? []} title="Sources" />
      </If>
      <View class="flex-row items-center gap-3">
        <Text
          role="button"
          accessibilityLabel="Good response"
          onPress={() => {
            const next = currentFeedback() === "up" ? null : "up";
            feedback.set(next);
            props.onFeedbackChange?.(next);
          }}
          class={cn(
            "cursor-pointer rounded-full px-2 py-1 text-sm",
            currentFeedback() === "up" ? "bg-success/15 text-success" : "text-muted-foreground active:bg-muted",
          )}
        >
          {"👍"}
        </Text>
        <Text
          role="button"
          accessibilityLabel="Bad response"
          onPress={() => {
            const next = currentFeedback() === "down" ? null : "down";
            feedback.set(next);
            props.onFeedbackChange?.(next);
          }}
          class={cn(
            "cursor-pointer rounded-full px-2 py-1 text-sm",
            currentFeedback() === "down" ? "bg-destructive/15 text-destructive" : "text-muted-foreground active:bg-muted",
          )}
        >
          {"👎"}
        </Text>
        <If when={props.status === "error"}>
          <Text
            role="button"
            accessibilityLabel="Retry"
            onPress={props.onRetry}
            class="cursor-pointer text-xs font-medium text-destructive"
          >
            {"Retry"}
          </Text>
        </If>
      </View>
    </View>
  );
}
