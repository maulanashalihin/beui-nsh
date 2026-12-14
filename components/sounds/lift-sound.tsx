import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "lift" be-ui sound, synthesized offline and played natively. */
export function LiftSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="lift" {...props} />;
}
