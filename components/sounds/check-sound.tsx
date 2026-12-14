import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "check" be-ui sound, synthesized offline and played natively. */
export function CheckSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="check" {...props} />;
}
