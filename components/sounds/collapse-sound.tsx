import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "collapse" be-ui sound, synthesized offline and played natively. */
export function CollapseSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="collapse" {...props} />;
}
