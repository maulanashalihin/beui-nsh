import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "press" be-ui sound, synthesized offline and played natively. */
export function PressSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="press" {...props} />;
}
