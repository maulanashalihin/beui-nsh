import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "receive" be-ui sound, synthesized offline and played natively. */
export function ReceiveSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="receive" {...props} />;
}
