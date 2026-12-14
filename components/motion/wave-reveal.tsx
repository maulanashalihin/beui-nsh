import { signal, Text, View } from "nsh";
import { Button } from "./button";
import { TextAnimation } from "./text-animation";
import { cn } from "../../lib/utils";

export interface WaveRevealProps {
  /** Text shown before the wave. */
  text: string;
  /** Text revealed after the wave passes. */
  revealedText?: string;
  /** Controlled reveal state. */
  revealed?: boolean;
  defaultRevealed?: boolean;
  onRevealComplete?: () => void;
  className?: string;
}

/**
 * be-ui's WaveReveal on NSH: letters cascade in (TextAnimation cascade)
 * and settle into the revealed text — the wave passes left to right.
 * Pressing the revealed state toggles back to the plain text.
 */
export function WaveReveal(props: WaveRevealProps) {
  const internal = signal(props.defaultRevealed ?? false);
  const revealed = () => props.revealed ?? internal();
  const show = () => revealed();
  return (
    <View class={cn("items-center gap-3", props.className)}>
      <If when={show()}>
        <TextAnimation text={props.revealedText ?? props.text} variant="cascade" className="text-xl font-semibold tracking-tight" />
      </If>
      <If when={!show()}>
        <Text class="text-xl font-semibold tracking-tight text-muted-foreground">{props.text}</Text>
      </If>
      <Button
        size="sm"
        variant="secondary"
        onPress={() => {
          const next = !show();
          internal.set(next);
          if (next) props.onRevealComplete?.();
        }}
      >
        <Text>{show() ? "Reset" : "Reveal"}</Text>
      </Button>
    </View>
  );
}
