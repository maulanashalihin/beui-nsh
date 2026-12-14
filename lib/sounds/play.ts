import { Sound as NshSound } from "nsh";
import { renderRecipe } from "../synth";
import { SOUND_RECIPES } from "./recipes";

const cache = new Map<string, Promise<NshSound>>();

/**
 * Plays a synthesized be-ui sound by recipe key: renders the recipe to
 * WAV bytes once (cached; NSH caps decoded sounds at 64), loads it
 * through the native Sound, and plays. `pitch` multiplies every
 * frequency, as the web engine's PlayOptions.pitch does.
 */
export async function playSound(key: string, options?: { volume?: number; pitch?: number }): Promise<void> {
  const recipe = SOUND_RECIPES[key];
  if (!recipe) return;
  let pending = cache.get(key);
  if (!pending) {
    const spread = recipe.vary ? 1 + (Math.random() * 2 - 1) * recipe.vary : 1;
    const bytes = renderRecipe(recipe, spread * (options?.pitch ?? 1));
    pending = NshSound.load(bytes);
    cache.set(key, pending);
  }
  const sound = await pending;
  sound.play({ volume: options?.volume ?? 1 });
}

/** Warm the cache for a sound (loads its bytes ahead of the first tap). */
export function preloadSound(key: string): void {
  void playSound(key, { volume: 0 });
}
