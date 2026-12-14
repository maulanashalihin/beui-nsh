import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "chime" be-ui sound, synthesized offline and played natively. */
export function ChimeSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="chime" {...props} />;
}
