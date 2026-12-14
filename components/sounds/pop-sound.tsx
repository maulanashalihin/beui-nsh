import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "pop" be-ui sound, synthesized offline and played natively. */
export function PopSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="pop" {...props} />;
}
