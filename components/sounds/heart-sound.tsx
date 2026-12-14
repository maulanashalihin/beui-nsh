import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "heart" be-ui sound, synthesized offline and played natively. */
export function HeartSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="heart" {...props} />;
}
