import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "bubble" be-ui sound, synthesized offline and played natively. */
export function BubbleSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="bubble" {...props} />;
}
