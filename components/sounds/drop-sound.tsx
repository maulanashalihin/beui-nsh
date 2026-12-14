import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "drop" be-ui sound, synthesized offline and played natively. */
export function DropSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="drop" {...props} />;
}
