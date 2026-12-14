import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "bell" be-ui sound, synthesized offline and played natively. */
export function BellSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="bell" {...props} />;
}
