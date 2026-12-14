import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "ping" be-ui sound, synthesized offline and played natively. */
export function PingSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="ping" {...props} />;
}
