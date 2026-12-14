import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "dismiss" be-ui sound, synthesized offline and played natively. */
export function DismissSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="dismiss" {...props} />;
}
