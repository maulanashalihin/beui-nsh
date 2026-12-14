import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "burst" be-ui sound, synthesized offline and played natively. */
export function BurstSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="burst" {...props} />;
}
