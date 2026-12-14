import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "tap" be-ui sound, synthesized offline and played natively. */
export function TapSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="tap" {...props} />;
}
