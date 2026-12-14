import { createAnimatedValue, Image, signal, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface ViewerImage {
  src: string;
  alt: string;
}

export interface ImageViewerProps {
  images: ViewerImage[];
  /** Selected index (controlled). */
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  /** Frame height. Default: 260 */
  height?: number;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's ImageViewer on NSH: main image with pinch zoom and pan (native
 * gesture values), double-tap to reset, thumbnail rail beneath. Zoom
 * resets on every image change.
 */
export function ImageViewer(props: ImageViewerProps) {
  const state = controlled(() => props.value, props.defaultValue ?? 0, props.onValueChange);
  const pinch = createAnimatedValue(1);
  const panX = createAnimatedValue(0);
  const panY = createAnimatedValue(0);
  const index = () => Math.max(0, Math.min(props.images.length - 1, state.get()));
  const current = () => props.images[index()];
  const reset = () => {
    pinch.spring(1, { stiffness: 300, damping: 30 });
    panX.spring(0, { stiffness: 300, damping: 30 });
    panY.spring(0, { stiffness: 300, damping: 30 });
  };
  return (
    <View class={cn("w-full gap-2", props.className)}>
      <View
        style={{ height: props.height ?? 260 }}
        class="relative w-full overflow-hidden rounded-3xl border border-border bg-muted"
      >
        <If when={current() !== undefined}>
          <View
            pinch={{ scale: pinch }}
            pan={{ x: panX, y: panY }}
            onPress={(e) => {
              if (e.clickCount === 2) reset();
            }}
            class="absolute inset-0"
          >
            <Image
              src={current()?.src}
              accessibilityLabel={current()?.alt}
              style={{
                transform: [{ scaleX: pinch }, { scaleY: pinch }],
              }}
              class="h-full w-full"
            />
          </View>
        </If>
      </View>
      <View class="flex-row items-center gap-2">
        <Each of={props.images} key={(image, i) => `${image.src}-${i}`}>
          {(image, i) => (
            <View
              role="button"
              accessibilityLabel={image().alt}
              onPress={() => {
                state.set(i());
                pinch.set(1);
                panX.set(0);
                panY.set(0);
              }}
              class={cn(
                "size-14 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2",
                index() === i() ? "border-primary" : "border-transparent opacity-70 hover:opacity-100",
              )}
            >
              <Image src={image().src} class="h-full w-full" />
            </View>
          )}
        </Each>
        <Text class="pl-1 text-xs tabular-nums text-muted-foreground">
          {`${index() + 1} / ${props.images.length}`}
        </Text>
      </View>
    </View>
  );
}
