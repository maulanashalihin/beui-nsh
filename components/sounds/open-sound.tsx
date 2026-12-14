import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "open" be-ui sound, synthesized offline and played natively. */
export function OpenSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="open" {...props} />;
}
