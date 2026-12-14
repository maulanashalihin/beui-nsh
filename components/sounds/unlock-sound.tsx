import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "unlock" be-ui sound, synthesized offline and played natively. */
export function UnlockSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="unlock" {...props} />;
}
