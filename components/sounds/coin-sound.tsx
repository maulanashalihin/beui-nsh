import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "coin" be-ui sound, synthesized offline and played natively. */
export function CoinSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="coin" {...props} />;
}
