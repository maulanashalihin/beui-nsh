import { effect, signal, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { cn } from "../../lib/utils";

export interface DownloadButtonProps {
  /** Runs the download; the button animates while it is pending. */
  onDownload?: () => void | Promise<void>;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's DownloadButton on NSH: Download → percent with a fill bar →
 * "Downloaded" check. With no `onDownload` the demo progress runs ~1.2s.
 */
export function DownloadButton(props: DownloadButtonProps) {
  const progress = signal(-1);
  let timer: number | undefined;
  effect(() => () => {
    if (timer !== undefined) clearInterval(timer);
  });
  const start = () => {
    if (progress() >= 0) return;
    void props.onDownload?.();
    progress.set(0);
    timer = setInterval(() => {
      progress.update((n) => {
        const next = n + 4;
        if (next >= 100) {
          if (timer !== undefined) clearInterval(timer);
          setTimeout(() => progress.set(-1), 1600);
          return 100;
        }
        return next;
      });
    }, 48);
  };
  const done = () => progress() === 100;
  return (
    <View class={cn("gap-1.5", props.className)}>
      <BaseButton
        accessibilityLabel={props.accessibilityLabel ?? "Download"}
        disabled={props.disabled || progress() >= 0}
        busy={progress() >= 0 && !done()}
        onPress={start}
        class="h-10 flex-row cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-90"
      >
        <Text class="text-sm font-medium text-primary-foreground">
          {done() ? "✓ Downloaded" : progress() >= 0 ? `Downloading ${progress()}%` : "↓ Download"}
        </Text>
      </BaseButton>
      <If when={progress() >= 0 && !done()}>
        <View class="h-1 overflow-hidden rounded-full bg-muted">
          <View
            style={{ width: `${progress()}%` }}
            class="h-full rounded-full bg-primary"
          />
        </View>
      </If>
    </View>
  );
}
