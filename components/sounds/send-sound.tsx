import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "send" be-ui sound, synthesized offline and played natively. */
export function SendSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="send" {...props} />;
}
