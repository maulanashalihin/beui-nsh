import { signal, Text, View } from "nsh";
import { Popover } from "nsh/base";
import { StatefulButton } from "../motion/button";
import { Input } from "../motion/input";
import { cn } from "../../lib/utils";

export interface FeedbackWidgetProps {
  /** Called with the message once sent. */
  onSubmit?: (message: string) => void;
  className?: string;
}

/**
 * be-ui's FeedbackWidget block on NSH: a corner pill that opens a small
 * popover form; sending morphs through the stateful button to a check,
 * then the panel closes (the web's corner morph, native popover motion).
 */
export function FeedbackWidget(props: FeedbackWidgetProps) {
  const open = signal(false);
  const message = signal("");
  const state = signal<"idle" | "loading" | "success" | "error">("idle");
  const send = () => {
    if (message().trim().length === 0) {
      state.set("error");
      setTimeout(() => state.set("idle"), 1200);
      return;
    }
    state.set("loading");
    setTimeout(() => {
      props.onSubmit?.(message());
      state.set("success");
      setTimeout(() => {
        state.set("idle");
        message.set("");
        open.set(false);
      }, 900);
    }, 700);
  };
  return (
    <Popover
      open={open()}
      onOpenChange={({ open: next }) => open.set(next)}
      placement="top"
      align="end"
      popupClass="w-72 rounded-2xl border border-border bg-background p-4 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)]"
      trigger={
        <View class="h-10 flex-row cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 text-primary-foreground hover:bg-primary/90">
          <Text class="text-sm text-primary-foreground">{"💬"}</Text>
          <Text class="text-sm font-medium text-primary-foreground">Feedback</Text>
        </View>
      }
      class={cn("self-end", props.className)}
    >
      <View class="gap-3">
        <View class="gap-0.5">
          <Text class="text-sm font-medium text-foreground">What's on your mind?</Text>
          <Text class="text-xs text-muted-foreground">We read every note.</Text>
        </View>
        <Input
          value={message()}
          onChange={(v) => message.set(v)}
          placeholder="Something broke, or a wish…"
          multiline
          accessibilityLabel="Feedback message"
        />
        <StatefulButton label="Send feedback" state={state()} onPress={send} className="w-full" />
      </View>
    </Popover>
  );
}

