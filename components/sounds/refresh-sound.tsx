import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "refresh" be-ui sound, synthesized offline and played natively. */
export function RefreshSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="refresh" {...props} />;
}
