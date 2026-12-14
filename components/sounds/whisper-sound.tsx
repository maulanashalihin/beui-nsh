import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "whisper" be-ui sound, synthesized offline and played natively. */
export function WhisperSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="whisper" {...props} />;
}
