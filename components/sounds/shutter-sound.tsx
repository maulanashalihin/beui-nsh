import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "shutter" be-ui sound, synthesized offline and played natively. */
export function ShutterSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="shutter" {...props} />;
}
