import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "success" be-ui sound, synthesized offline and played natively. */
export function SuccessSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="success" {...props} />;
}
