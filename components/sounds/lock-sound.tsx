import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "lock" be-ui sound, synthesized offline and played natively. */
export function LockSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="lock" {...props} />;
}
