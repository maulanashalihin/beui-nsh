import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "delete" be-ui sound, synthesized offline and played natively. */
export function DeleteSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="delete" {...props} />;
}
