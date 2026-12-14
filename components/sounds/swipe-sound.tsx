import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "swipe" be-ui sound, synthesized offline and played natively. */
export function SwipeSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="swipe" {...props} />;
}
