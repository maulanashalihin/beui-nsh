import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "timer" be-ui sound, synthesized offline and played natively. */
export function TimerSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="timer" {...props} />;
}
