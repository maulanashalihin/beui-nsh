import { context, createAnimatedValue, Scroll, signal, Text, View, type AnimatedNode, type JSX } from "nsh";
import { cn } from "../../lib/utils";

const ScrollOffsetContext = context<ReturnType<typeof createAnimatedValue> | null>(null);

export interface ScrollAnimationProps {
  children?: JSX.Element;
  /** Show the top progress bar. Default: true */
  progressBar?: boolean;
  className?: string;
  contentClassName?: string;
}

/**
 * be-ui's ScrollAnimation family on NSH, built on one native scrollValue:
 * a top progress bar, <ParallaxView> layers translating against the
 * scroll, and <RevealOnScroll> items fading up as they arrive.
 */
export function ScrollAnimation(props: ScrollAnimationProps) {
  const scrollValue = createAnimatedValue(0);
  const progress = signal(0);
  return (
    <ScrollOffsetContext.Provider value={scrollValue}>
      <View class={cn("relative flex-1 overflow-hidden", props.className)}>
        <Scroll
          style={{ flex: 1 }}
          scrollValue={scrollValue}
          onScroll={({ offset, contentSize, size }) => {
            const range = Math.max(1, contentSize.height - size.height);
            progress.set(Math.max(0, Math.min(1, offset.y / range)));
          }}
        >
          <View class={cn("gap-4 p-4", props.contentClassName)}>{props.children}</View>
        </Scroll>
        {props.progressBar !== false ? (
          <View class="absolute inset-x-0 top-0 h-1 bg-muted">
            <View
              style={{ transform: [{ scaleX: progress() }] }}
              class="h-full w-full origin-left bg-primary"
            />
          </View>
        ) : null}
      </View>
    </ScrollOffsetContext.Provider>
  );
}

export function ParallaxView(props: {
  /** -1 (slower) .. 1 (faster). */
  factor?: number;
  className?: string;
  children?: JSX.Element;
}) {
  const scrollValue = ScrollOffsetContext();
  const translate = scrollValue
    ? scrollValue.interpolate({ inputRange: [0, 1000], outputRange: [0, (props.factor ?? 0.3) * 1000] })
    : 0;
  return (
    <View
      style={{ transform: [{ translateY: translate as AnimatedNode }] }}
      class={props.className}
    >
      {props.children}
    </View>
  );
}

export function RevealOnScroll(props: {
  /** Scroll offset where this item enters. */
  at: number;
  className?: string;
  children?: JSX.Element;
}) {
  const scrollValue = ScrollOffsetContext();
  if (!scrollValue) return <View class={props.className}>{props.children}</View>;
  const opacity = scrollValue.interpolate({ inputRange: [props.at - 60, props.at + 40], outputRange: [0, 1] });
  const rise = scrollValue.interpolate({ inputRange: [props.at - 60, props.at + 40], outputRange: [24, 0] });
  return (
    <View style={{ opacity, transform: [{ translateY: rise }] }} class={props.className}>
      {props.children}
    </View>
  );
}

export function ScrollValueText(props: { className?: string }) {
  return (
    <Text class={cn("text-xs text-muted-foreground", props.className)}>
      {"scroll-linked"}
    </Text>
  );
}
