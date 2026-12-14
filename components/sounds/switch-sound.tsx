import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "switch" be-ui sound, synthesized offline and played natively. */
export function SwitchSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="switch" {...props} />;
}
