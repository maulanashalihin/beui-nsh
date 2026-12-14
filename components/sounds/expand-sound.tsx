import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "expand" be-ui sound, synthesized offline and played natively. */
export function ExpandSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="expand" {...props} />;
}
