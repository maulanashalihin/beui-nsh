import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "type" be-ui sound, synthesized offline and played natively. */
export function TypeSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="type" {...props} />;
}
