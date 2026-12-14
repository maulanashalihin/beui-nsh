import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "close" be-ui sound, synthesized offline and played natively. */
export function CloseSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="close" {...props} />;
}
