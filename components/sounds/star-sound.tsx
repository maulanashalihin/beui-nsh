import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "star" be-ui sound, synthesized offline and played natively. */
export function StarSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="star" {...props} />;
}
