import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "disconnect" be-ui sound, synthesized offline and played natively. */
export function DisconnectSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="disconnect" {...props} />;
}
