import { Image, Text, View, type JSX } from "nsh";
import { Button } from "../motion/button";
import { cn } from "../../lib/utils";

export type ImageGenerationStatus = "idle" | "generating" | "done" | "error";

export interface ImageGenerationProps {
  /** The generated image (URL or asset) once done. */
  src?: string;
  status?: ImageGenerationStatus;
  /** The prompt that produced it, shown as a chip. */
  prompt?: string;
  /** e.g. "1024 × 1024". */
  resolution?: string;
  /** e.g. "16:9". */
  aspectRatio?: string;
  statusText?: string;
  showStatus?: boolean;
  interactive?: boolean;
  onRetry?: () => void;
  children?: JSX.Element;
  className?: string;
}

/**
 * be-ui's ImageGeneration on NSH: framed media slot — shimmering while
 * generating with prompt/resolution chips, the image once done, retry on
 * error. Aspect box keeps the frame stable across states.
 */
export function ImageGeneration(props: ImageGenerationProps) {
  const status = () => props.status ?? "idle";
  const ratio = () => {
    const [w, h] = (props.aspectRatio ?? "16:9").split(":").map((n) => Number(n.trim()) || 1);
    return w / h;
  };
  return (
    <View class={cn("w-full gap-2", props.className)}>
      <View
        style={{ aspectRatio: ratio() }}
        class="w-full overflow-hidden rounded-2xl border border-border bg-muted"
      >
        <If when={status() === "generating"}>
          <View class="flex-1 animate-pulse items-center justify-center gap-2 bg-muted p-6">
            <Text class="text-lg text-muted-foreground">{"🖼"}</Text>
            <Text class="text-center text-sm text-muted-foreground">
              {props.statusText ?? "Generating…"}
            </Text>
          </View>
        </If>
        <If when={status() === "done" && props.src}>
          <Image src={props.src} class="h-full w-full" />
        </If>
        <If when={status() === "done" && !props.src}>
          <View class="flex-1 items-center justify-center bg-muted p-6">{props.children}</View>
        </If>
        <If when={status() === "error"}>
          <View class="flex-1 items-center justify-center gap-2 p-6">
            <Text class="text-sm text-destructive">Generation failed</Text>
            <If when={props.onRetry}>
              <Button size="sm" variant="secondary" onPress={props.onRetry}>
                <Text>Retry</Text>
              </Button>
            </If>
          </View>
        </If>
        <If when={status() === "idle"}>
          <View class="flex-1 items-center justify-center p-6">
            <Text class="text-sm text-muted-foreground">Nothing here yet</Text>
          </View>
        </If>
      </View>
      <View class="flex-row flex-wrap items-center gap-1.5">
        {props.prompt ? (
          <View class="rounded-full bg-muted px-2.5 py-1">
            <Text class="text-xs text-foreground">{props.prompt}</Text>
          </View>
        ) : null}
        {props.resolution ? (
          <View class="rounded-full bg-muted px-2.5 py-1">
            <Text class="font-mono text-[11px] text-muted-foreground">{props.resolution}</Text>
          </View>
        ) : null}
        {props.aspectRatio ? (
          <View class="rounded-full bg-muted px-2.5 py-1">
            <Text class="font-mono text-[11px] text-muted-foreground">{props.aspectRatio}</Text>
          </View>
        ) : null}
        {props.showStatus ? (
          <Text class="text-xs text-muted-foreground">{status()}</Text>
        ) : null}
      </View>
    </View>
  );
}
