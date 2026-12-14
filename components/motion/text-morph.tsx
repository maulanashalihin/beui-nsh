import { createAnimatedValue, effect, reduceMotion, signal, Text, untracked } from "nsh";
import { EASE_OUT_EASING } from "../../lib/ease";
import { cn } from "../../lib/utils";

export interface TextMorphProps {
  /** The text shown; changes morph out and back in. */
  text: string;
  className?: string;
}

/**
 * be-ui's TextMorph on NSH: when `text` changes, the label fades and rises
 * away, swaps, and settles back (the web morphs per character; native text
 * is one laid-out paragraph, so the morph happens per word-swap).
 */
export function TextMorph(props: TextMorphProps) {
  const shown = signal(untracked(() => props.text));
  const progress = createAnimatedValue(1);
  const opacity = progress;
  const rise = progress.interpolate({ inputRange: [0, 1], outputRange: [8, 0] });

  effect(() => {
    const next = props.text;
    if (next === untracked(() => shown())) return;
    if (reduceMotion()) {
      shown.set(next);
      return;
    }
    void (async () => {
      await progress.timing(0, { duration: 140, easing: EASE_OUT_EASING });
      shown.set(next);
      await progress.timing(1, { duration: 260, easing: EASE_OUT_EASING });
    })();
  });

  return (
    <Text
      style={{ opacity, transform: [{ translateY: rise }] }}
      class={cn("text-foreground", props.className)}
    >
      {shown()}
    </Text>
  );
}
