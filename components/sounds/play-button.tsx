import { Text, View } from "nsh";
import { Button } from "../motion/button";
import { SOUND_RECIPES } from "../../lib/sounds/recipes";
import { playSound } from "../../lib/sounds/play";
import { cn } from "../../lib/utils";

export interface SoundPlayButtonProps {
  /** Recipe key, e.g. "press" (see lib/sounds/recipes.ts). */
  sound: string;
  /** Label override; defaults to the recipe name. */
  label?: string;
  volume?: number;
  pitch?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * The sounds catalog's play row: a pill that plays one synthesized be-ui
 * sound (offline-rendered WAV through NSH's native Sound). This is the
 * shared body under every per-sound component in this folder.
 */
export function SoundPlayButton(props: SoundPlayButtonProps) {
  const recipe = SOUND_RECIPES[props.sound];
  return (
    <View class={cn("flex-row items-center gap-2.5", props.className)}>
      <Button
        size="sm"
        variant="secondary"
        disabled={props.disabled}
        accessibilityLabel={`Play ${props.label ?? recipe?.name ?? props.sound} sound`}
        onPress={() => {
          void playSound(props.sound, { volume: props.volume, pitch: props.pitch });
        }}
      >
        <Text>{"▶"}</Text>
        <Text>{props.label ?? recipe?.name ?? props.sound}</Text>
      </Button>
      {recipe ? (
        <Text class="font-mono text-xs tabular-nums text-muted-foreground">
          {`${recipe.duration.toFixed(2)}s`}
        </Text>
      ) : null}
    </View>
  );
}
