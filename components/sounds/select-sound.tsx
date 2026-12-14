import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "select" be-ui sound, synthesized offline and played natively. */
export function SelectSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="select" {...props} />;
}
