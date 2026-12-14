import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "error" be-ui sound, synthesized offline and played natively. */
export function ErrorSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="error" {...props} />;
}
