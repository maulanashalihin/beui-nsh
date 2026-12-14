import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "tick" be-ui sound, synthesized offline and played natively. */
export function TickSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="tick" {...props} />;
}
