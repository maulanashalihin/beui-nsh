import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "connect" be-ui sound, synthesized offline and played natively. */
export function ConnectSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="connect" {...props} />;
}
