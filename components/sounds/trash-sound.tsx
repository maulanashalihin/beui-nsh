import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "trash" be-ui sound, synthesized offline and played natively. */
export function TrashSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="trash" {...props} />;
}
