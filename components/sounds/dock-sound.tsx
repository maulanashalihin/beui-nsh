import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "dock" be-ui sound, synthesized offline and played natively. */
export function DockSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="dock" {...props} />;
}
