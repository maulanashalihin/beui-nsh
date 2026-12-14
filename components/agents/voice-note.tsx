import { effect, signal, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Button } from "../motion/button";
import { cn } from "../../lib/utils";

export interface VoiceNoteProps {
  /** Mic level 0..1 while recording (drives the bars). */
  level?: number;
  /** Seconds; recording stops itself here. Default: 120 */
  maxDuration?: number;
  onRecordStart?: () => void;
  onDiscard?: () => void;
  /** Called with the recorded seconds on send. */
  onSend?: (seconds: number) => void;
  disabled?: boolean;
  className?: string;
}

const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
};

/**
 * be-ui's VoiceNote on NSH: press the mic, a timer counts while live
 * bars dance with `level`; send hands back the seconds, trash discards.
 */
export function VoiceNote(props: VoiceNoteProps) {
  const recording = signal(false);
  const elapsed = signal(0);
  let timer: number | undefined;

  const stop = () => {
    recording.set(false);
    if (timer !== undefined) clearInterval(timer);
    timer = undefined;
  };

  effect(() => () => {
    if (timer !== undefined) clearInterval(timer);
  });

  const start = () => {
    recording.set(true);
    elapsed.set(0);
    props.onRecordStart?.();
    if (timer !== undefined) clearInterval(timer);
    timer = setInterval(() => {
      elapsed.update((n) => n + 1);
      if (elapsed() >= (props.maxDuration ?? 120)) stop();
    }, 1000);
  };

  const level = () => props.level ?? 0.4;
  const barHeight = (i: number) => {
    const wave = 0.5 + 0.5 * Math.abs(Math.sin(elapsed() * 1.7 + i * 1.3));
    return Math.round(6 + level() * 26 * wave);
  };

  return (
    <View class={cn("w-full gap-2.5 rounded-3xl border border-border bg-card p-3", props.className)}>
      <View class="flex-row items-center gap-3">
        <BaseButton
          accessibilityLabel={recording() ? "Stop recording" : "Start recording"}
          disabled={props.disabled}
          onPress={() => (recording() ? stop() : start())}
          class={cn(
            "size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-primary-foreground",
            recording() ? "animate-pulse bg-destructive" : "bg-primary hover:bg-primary/90",
            "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          )}
        >
          <Text class="text-base text-primary-foreground">{recording() ? "■" : "🎤"}</Text>
        </BaseButton>
        <View class="flex-1 gap-1">
          <Text class="font-mono text-sm tabular-nums text-foreground">
            {formatTime(elapsed())}
            <Text class="text-muted-foreground">{` / ${formatTime(props.maxDuration ?? 120)}`}</Text>
          </Text>
          <View class="h-8 flex-row items-center gap-1">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
              <View
                style={{ height: recording() ? barHeight(i) : 6 }}
                class={cn("w-1 rounded-full", recording() ? "bg-accent" : "bg-border-strong")}
              />
            ))}
          </View>
        </View>
      </View>
      <If when={recording() || elapsed() > 0}>
        <View class="flex-row justify-end gap-2">
          <Button
            size="sm"
            variant="ghost"
            onPress={() => {
              stop();
              elapsed.set(0);
              props.onDiscard?.();
            }}
          >
            <Text>Discard</Text>
          </Button>
          <Button
            size="sm"
            disabled={!recording() && elapsed() === 0}
            onPress={() => {
              const seconds = elapsed();
              stop();
              props.onSend?.(seconds);
              elapsed.set(0);
            }}
          >
            <Text>Send voice note</Text>
          </Button>
        </View>
      </If>
    </View>
  );
}
