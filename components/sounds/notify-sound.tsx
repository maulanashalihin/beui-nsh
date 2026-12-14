import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "notify" be-ui sound, synthesized offline and played natively. */
export function NotifySoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="notify" {...props} />;
}
