import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "warning" be-ui sound, synthesized offline and played natively. */
export function WarningSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="warning" {...props} />;
}
