import { effect, Scroll, signal, Text, View, type JSX, type ScrollRef } from "nsh";
import { cn } from "../../lib/utils";

export interface MessageScrollerProps {
  /** Scroller content (the messages). */
  children?: JSX.Element;
  /** While true, new content follows to the bottom. */
  busy?: boolean;
  /** Jump-to-bottom button label. Default: "New messages" */
  label?: string;
  /** Fires when the follow state flips. */
  onFollowChange?: (following: boolean) => void;
  className?: string;
  contentClassName?: string;
}

/**
 * be-ui's MessageScroller on NSH: a Scroll that tracks whether you are at
 * the bottom; scrolling upWhile busy shows the jump pill, and a press
 * (or returning to the bottom) resumes following. Content changes while
 * following scroll to the end.
 */
export function MessageScroller(props: MessageScrollerProps) {
  const scroller = signal<ScrollRef | undefined>(undefined);
  const following = signal(true);
  const unseen = signal(0);

  effect(() => {
    const next = following();
    props.onFollowChange?.(next);
  });

  return (
    <View class={cn("relative flex-1", props.className)}>
      <Scroll
        ref={scroller}
        style={{ flex: 1 }}
        onScroll={({ offset, contentSize, size }) => {
          const atBottom = offset.y + size.height >= contentSize.height - 48;
          if (atBottom) {
            if (!following()) following.set(true);
            if (unseen() !== 0) unseen.set(0);
          } else if (following()) {
            following.set(false);
          }
        }}
      >
        <View class={cn("gap-2.5 p-4", props.contentClassName)}>{props.children}</View>
      </Scroll>
      <If when={!following()}>
        <View class="absolute inset-x-0 bottom-3 items-center">
          <View
            role="button"
            accessibilityLabel={props.label ?? "New messages"}
            onPress={() => {
              scroller()?.scrollToEnd();
              following.set(true);
              unseen.set(0);
            }}
            class="cursor-pointer flex-row items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 shadow-md"
          >
            <Text class="text-xs font-medium text-primary-foreground">{"↓"}</Text>
            <Text class="text-xs font-medium text-primary-foreground">{props.label ?? "New messages"}</Text>
          </View>
        </View>
      </If>
    </View>
  );
}
