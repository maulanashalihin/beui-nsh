import { Scroll, Text, View } from "nsh";
import { SoundPlayButton } from "./play-button";
import { SOUND_RECIPES } from "../../lib/sounds/recipes";
import { cn } from "../../lib/utils";

export interface SoundKitProps {
  /** Recipe keys to include; defaults to the whole kit. */
  sounds?: string[];
  className?: string;
}

/**
 * be-ui's Sound Kit: the full synthesized library in one scrollable pack —
 * every recipe rendered to WAV on first play and cached in the native
 * sound pool. No audio files ship with the app.
 */
export function SoundKit(props: SoundKitProps) {
  const keys = props.sounds ?? Object.keys(SOUND_RECIPES);
  return (
    <View class={cn("w-full max-w-96 rounded-3xl border border-border bg-card p-4", props.className)}>
      <Text class="pb-2 text-sm font-medium text-foreground">Sound Kit · {keys.length} sounds</Text>
      <Scroll style={{ maxHeight: 320 }}>
        <View class="gap-1.5">
          <Each of={keys} key={(key) => key}>
            {(key) => <SoundPlayButton sound={key()} />}
          </Each>
        </View>
      </Scroll>
    </View>
  );
}
