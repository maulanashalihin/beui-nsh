import { SoundPlayButton, type SoundPlayButtonProps } from "./play-button";

/** The "camera" be-ui sound, synthesized offline and played natively. */
export function CameraSoundButton(props: Omit<SoundPlayButtonProps, "sound">) {
  return <SoundPlayButton sound="camera" {...props} />;
}
