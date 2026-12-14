import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "reveal" be-ui sound, synthesized offline and played natively. */
export function RevealSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="reveal" {...props} />;
}
