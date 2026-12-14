import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "navigate" be-ui sound, synthesized offline and played natively. */
export function NavigateSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="navigate" {...props} />;
}
