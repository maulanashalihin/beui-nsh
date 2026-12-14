import { Canvas, effect, signal, untracked, View } from "nsh";
import { cn } from "../../lib/utils";

export interface ConfettiProps {
  /** Increment to fire a burst. */
  burst: number;
  width?: number;
  height?: number;
  /** Pieces per burst. Default: 46 */
  pieces?: number;
  className?: string;
}

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  color: string;
  size: number;
  life: number;
}

const COLORS = ["#17a8c2", "#2fae6e", "#d9a521", "#d8453d", "#262626", "#f5f5f5"];

/**
 * be-ui's confetti on NSH: the web fires an imperative canvas burst; here
 * the component owns a Canvas and `burst` changes spawn pieces that fall
 * with gravity until they leave the box.
 */
export function Confetti(props: ConfettiProps) {
  const width = props.width ?? 320;
  const height = props.height ?? 180;
  const pieces = signal<Piece[]>([]);
  let lastBurst = untracked(() => props.burst);
  let timer: number | undefined;

  effect(() => {
    const current = props.burst;
    if (current === lastBurst) return;
    lastBurst = current;
    const spawned: Piece[] = Array.from({ length: props.pieces ?? 46 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 4 + Math.random() * 7;
      return {
        x: width / 2 + (Math.random() - 0.5) * 24,
        y: height * 0.85,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 4 + Math.random() * 5,
        life: 90 + Math.random() * 40,
      };
    });
    pieces.set(spawned);
    if (timer !== undefined) clearInterval(timer);
    timer = setInterval(() => {
      const next = pieces()
        .map((p) => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.32,
          vx: p.vx * 0.99,
          rot: p.rot + p.vr,
          life: p.life - 1,
        }))
        .filter((p) => p.life > 0 && p.y < height + 12);
      pieces.set(next);
      if (next.length === 0 && timer !== undefined) {
        clearInterval(timer);
        timer = undefined;
      }
    }, 16);
    return () => {
      if (timer !== undefined) clearInterval(timer);
    };
  });

  return (
    <View class={cn("overflow-hidden", props.className)} style={{ width, height }}>
      <Canvas
        style={{ width, height }}
        draw={(cx) => {
          cx.clearRect(0, 0, width, height);
          for (const p of pieces()) {
            cx.save();
            cx.translate(p.x, p.y);
            cx.rotate(p.rot);
            cx.fillStyle = p.color;
            cx.globalAlpha = Math.min(1, p.life / 30);
            cx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
            cx.restore();
          }
          cx.globalAlpha = 1;
        }}
      />
    </View>
  );
}
