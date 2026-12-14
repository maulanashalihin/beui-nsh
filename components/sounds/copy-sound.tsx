import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "copy" be-ui sound, synthesized offline and played natively. */
export function CopySoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="copy" {...props} />;
}
