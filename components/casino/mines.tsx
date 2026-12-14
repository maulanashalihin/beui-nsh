import { LayoutAnimation, signal, Text, View } from "nsh";
import { Button } from "../motion/button";
import { formatMultiplier } from "./format";
import { cn } from "../../lib/utils";

export type MinesTile = "gem" | "mine";

export interface MinesProps {
  /** Tiles per side. Default: 5 */
  size?: number;
  mines?: number;
  defaultMines?: number;
  bet?: number;
  /** Fixed mine layout (tile indices) for server/deterministic rounds. */
  layout?: number[];
  onReveal?: (tile: number, result: MinesTile, multiplier: number) => void;
  onCashOut?: (multiplier: number, payout: number, gems: number) => void;
  className?: string;
}

/** Fair payout: inverse of picking `gems` safe tiles in a row, −3% edge. */
export function minesMultiplier(tiles: number, mines: number, gems: number): number {
  if (gems <= 0) return 0;
  let p = 1;
  for (let i = 0; i < gems; i++) p *= (tiles - mines - i) / (tiles - i);
  return Math.floor((0.97 / p) * 100) / 100;
}

/**
 * be-ui's Mines on NSH: a 5×5 field of tiles — gems climb the multiplier
 * combinatorically, one mine ends the round, cash out any time.
 */
export function Mines(props: MinesProps) {
  const side = Math.max(2, Math.round(props.size ?? 5));
  const tiles = side * side;
  const mineCount = Math.max(1, Math.min(tiles - 1, Math.round(props.mines ?? props.defaultMines ?? 3)));
  const bet = props.bet ?? 1;
  const phase = signal<"idle" | "playing" | "busted" | "cashed">("idle");
  const mineSet = signal<number[]>([]);
  const revealed = signal<number[]>([]);
  const bustedAt = signal(-1);

  const start = () => {
    let mines: number[];
    if (props.layout && props.layout.length > 0) {
      mines = props.layout;
    } else {
      mines = [];
      while (mines.length < mineCount) {
        const pick = Math.floor(Math.random() * tiles);
        if (!mines.includes(pick)) mines.push(pick);
      }
    }
    mineSet.set(mines);
    revealed.set([]);
    bustedAt.set(-1);
    phase.set("playing");
  };

  const mult = () => minesMultiplier(tiles, mineSet().length || mineCount, revealed().length);
  const reveal = (tile: number) => {
    if (phase() !== "playing" || revealed().includes(tile)) return;
    if (mineSet().includes(tile)) {
      bustedAt.set(tile);
      phase.set("busted");
      LayoutAnimation.easeInEaseOut();
      props.onReveal?.(tile, "mine", 0);
      return;
    }
    const next = [...revealed(), tile];
    revealed.set(next);
    const m = minesMultiplier(tiles, mineSet().length, next.length);
    props.onReveal?.(tile, "gem", m);
    if (next.length >= tiles - mineSet().length) cashOut();
  };
  const cashOut = () => {
    if (phase() !== "playing" || revealed().length === 0) return;
    phase.set("cashed");
    props.onCashOut?.(mult(), bet * mult(), revealed().length);
  };

  const rows: number[][] = Array.from({ length: side }, (_, r) =>
    Array.from({ length: side }, (_, c) => r * side + c),
  );

  return (
    <View class={cn("w-full max-w-80 gap-3", props.className)}>
      <View class="flex-row items-center justify-between">
        <Text class="text-sm text-muted-foreground">
          {phase() === "playing"
            ? `${revealed().length} gems · ${formatMultiplier(mult())}`
            : phase() === "busted"
              ? "Bust — mine hit"
              : phase() === "cashed"
                ? `Cashed ${formatMultiplier(mult())}`
                : `${mineCount} mines hidden`}
        </Text>
        <Text class="font-mono text-sm tabular-nums text-foreground">
          {phase() === "playing" || phase() === "cashed" ? `Win ${(bet * mult()).toFixed(2)}` : ""}
        </Text>
      </View>
      <View class="gap-1.5">
        <Each of={rows} key={(row, r) => `row${r}`}>
          {(row) => (
            <View class="flex-row gap-1.5">
              <Each of={row()} key={(tile) => `${tile}`}>
                {(tile) => {
                  const idx = tile();
                  return (
                    <View
                      role="button"
                      accessibilityLabel={`Tile ${idx + 1}`}
                      onPress={() => reveal(idx)}
                      style={{ aspectRatio: 1 }}
                      class="flex-1 items-center justify-center rounded-xl border text-lg"
                      classList={{
                        "border-destructive bg-destructive/20": bustedAt() === idx,
                        "border-border bg-muted opacity-70":
                          (phase() === "busted" || phase() === "cashed") &&
                          mineSet().includes(idx) &&
                          !revealed().includes(idx),
                        "border-success/40 bg-success/15": revealed().includes(idx),
                        "cursor-pointer border-border bg-card hover:bg-muted active:bg-muted":
                          phase() === "playing" && !revealed().includes(idx),
                        "border-border bg-card":
                          phase() === "idle" && !revealed().includes(idx),
                      }}
                    >
                      <Text class="text-base">
                        {revealed().includes(idx)
                          ? "💎"
                          : (phase() === "busted" || phase() === "cashed") && mineSet().includes(idx)
                            ? "💣"
                            : "·"}
                      </Text>
                    </View>
                  );
                }}
              </Each>
            </View>
          )}
        </Each>
      </View>
      <If when={phase() !== "playing"}>
        <Button onPress={start} className="w-full">
          <Text>{phase() === "idle" ? "Start round" : "Play again"}</Text>
        </Button>
      </If>
      <If when={phase() === "playing"}>
        <Button variant="secondary" disabled={revealed().length === 0} onPress={cashOut} className="w-full">
          <Text>{`Cash out ${(bet * mult()).toFixed(2)}`}</Text>
        </Button>
      </If>
    </View>
  );
}
