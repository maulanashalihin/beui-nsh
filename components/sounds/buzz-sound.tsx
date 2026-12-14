import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "buzz" be-ui sound, synthesized offline and played natively. */
export function BuzzSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="buzz" {...props} />;
}
