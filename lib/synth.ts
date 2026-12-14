// Offline port of be-ui's WebAudio sound engine (lib/sounds/engine.ts).
//
// The web plays recipes live through oscillators, biquads and a convolver
// room. NSH has no WebAudio: `Sound.load` takes encoded bytes. So each
// recipe renders to a PCM WAV here, in plain JS, with the same semantics:
// tone (oscillator + glide/bend + exp envelope), noise (filtered white
// noise), click (short band-passed burst), strike (material partials with
// per-partial decay). The convolver room becomes a few darkened echo taps.

export interface ToneSpec {
  type?: "sine" | "square" | "triangle" | "sawtooth";
  freq: number;
  to?: number;
  glide?: number;
  bend?: number;
  at?: number;
  attack?: number;
  decay: number;
  gain: number;
}

export interface NoiseSpec {
  filter?: "bandpass" | "lowpass" | "highpass";
  freq: number;
  to?: number;
  q?: number;
  at?: number;
  attack?: number;
  decay: number;
  gain: number;
}

export interface ClickSpec {
  freq: number;
  q?: number;
  at?: number;
  decay?: number;
  gain: number;
}

export type MaterialName = "wood" | "plastic" | "glass" | "metal" | "mallet" | "bell";

export interface StrikeSpec {
  freq: number;
  material?: MaterialName;
  bend?: number;
  at?: number;
  decay: number;
  gain: number;
}

export interface Voice {
  tone(spec: ToneSpec): void;
  noise(spec: NoiseSpec): void;
  click(spec: ClickSpec): void;
  strike(spec: StrikeSpec): void;
}

export interface SoundRecipe {
  name: string;
  duration: number;
  vary?: number;
  room?: number;
  build: (voice: Voice) => void;
}

export const MATERIALS: Record<MaterialName, { partials: readonly (readonly [number, number])[]; damping: number }> = {
  wood: { partials: [[1, 1], [2.76, 0.3], [5.4, 0.08]], damping: 1.3 },
  plastic: { partials: [[1, 1], [2.43, 0.4], [4.86, 0.14]], damping: 0.9 },
  glass: { partials: [[1, 1], [2.32, 0.42], [4.25, 0.2], [6.63, 0.08]], damping: 0.55 },
  metal: { partials: [[1, 1], [2.76, 0.5], [5.4, 0.26], [8.93, 0.1]], damping: 0.4 },
  mallet: { partials: [[1, 1], [3.99, 0.2], [9.14, 0.05]], damping: 0.8 },
  bell: { partials: [[1, 1], [2.0, 0.34], [2.76, 0.2], [5.4, 0.07]], damping: 0.5 },
};

const SR = 22050;
const SETTLE = 0.015;
const SILENT = 0.0001;
const MASTER_GAIN = 0.16;
const CEILING = Math.min(12000, SR * 0.45);

const envelopeAt = (t: number, attack: number, decay: number, peak: number): number => {
  if (t < 0) return 0;
  if (t < attack) return peak * (attack > 0 ? t / attack : 1);
  const u = Math.min(1, (t - attack) / Math.max(0.0001, decay));
  return peak * Math.pow(SILENT / Math.max(peak, SILENT), u);
};

const waveAt = (type: string, phase: number): number => {
  switch (type) {
    case "square":
      return phase % (Math.PI * 2) < Math.PI ? 1 : -1;
    case "triangle":
      return (2 / Math.PI) * Math.asin(Math.sin(phase));
    case "sawtooth":
      return 2 * ((phase / (Math.PI * 2)) % 1) - 1;
    default:
      return Math.sin(phase);
  }
};

/** Renders one recipe to mono PCM16 WAV bytes. */
export function renderRecipe(recipe: SoundRecipe, pitch = 1): Uint8Array {
  const segments: ((out: Float32Array) => void)[] = [];
  let end = recipe.duration;

  const voice: Voice = {
    tone(spec) {
      const { type = "sine", freq, to, glide, bend, at = 0, attack = 0.002, decay, gain } = spec;
      end = Math.max(end, at + attack + decay);
      const base = freq * pitch;
      segments.push((out) => {
        const start = Math.floor(at * SR);
        const glideT = Math.max(glide ?? attack + decay, SETTLE);
        let phase = 0;
        for (let i = start; i < out.length; i++) {
          const t = i / SR - at;
          if (t > attack + decay + 0.02) break;
          const bendK = bend !== undefined && t < SETTLE ? Math.pow(bend, 1 - t / SETTLE) : 1;
          let f = base * bendK;
          if (to !== undefined) {
            const u = Math.min(1, t / glideT);
            f = Math.exp(Math.log(base) + (Math.log(to * pitch) - Math.log(base)) * u) * bendK;
          }
          phase += (2 * Math.PI * f) / SR;
          out[i] += waveAt(type, phase) * envelopeAt(t, attack, decay, gain);
        }
      });
    },
    noise(spec) {
      const { filter = "bandpass", freq, to, q = 1, at = 0, attack = 0.002, decay, gain } = spec;
      end = Math.max(end, at + attack + decay);
      segments.push((out) => {
        const start = Math.floor(at * SR);
        let lp1 = 0;
        let lp2 = 0;
        for (let i = start; i < out.length; i++) {
          const t = i / SR - at;
          if (t > attack + decay + 0.02) break;
          const u = Math.min(1, t / Math.max(0.0001, attack + decay));
          const fc = to !== undefined ? Math.exp(Math.log(freq) + (Math.log(to) - Math.log(freq)) * u) : freq;
          const c1 = Math.min(1, (2 * Math.PI * (fc * pitch) / (1.6 * q)) / SR);
          const c2 = Math.min(1, (2 * Math.PI * (fc * pitch * 1.6) / SR));
          const input = Math.random() * 2 - 1;
          lp1 += c1 * (input - lp1);
          lp2 += c2 * (lp1 - lp2);
          let v: number;
          if (filter === "lowpass") v = lp1;
          else if (filter === "highpass") v = input - lp1;
          else v = (lp2 - lp1) * 2.4;
          out[i] += v * envelopeAt(t, attack, decay, gain);
        }
      });
    },
    click({ freq, q = 2, at = 0, decay = 0.005, gain }) {
      this.noise({ freq: freq * (0.94 + Math.random() * 0.12), q, at, attack: 0.0005, decay, gain });
    },
    strike({ freq, material = "plastic", bend = 1.01, at = 0, decay, gain }) {
      const mat = MATERIALS[material];
      for (const [ratio, level] of mat.partials) {
        if (freq * ratio * pitch * bend > CEILING) continue;
        this.tone({
          freq: freq * ratio * (1 + (Math.random() * 2 - 1) * 0.003),
          bend,
          at,
          attack: 0.001,
          decay: decay / ratio ** mat.damping,
          gain: gain * level,
        });
      }
    },
  };

  recipe.build(voice);
  const room = recipe.room ?? 0.12;
  const tail = room > 0 ? 0.3 : 0.04;
  const length = Math.ceil((end + tail) * SR);
  const dry = new Float32Array(length);
  for (const run of segments) run(dry);

  const out = new Float32Array(length);
  for (let i = 0; i < length; i++) out[i] = dry[i] * MASTER_GAIN;
  if (room > 0) {
    const taps: [number, number][] = [[0.011, 0.5], [0.023, 0.38], [0.037, 0.27], [0.059, 0.18], [0.089, 0.1]];
    for (const [delay, g] of taps) {
      const off = Math.floor(delay * SR);
      let smooth = 0;
      for (let i = off; i < length; i++) {
        const src = dry[i - off];
        smooth += 0.28 * (src - smooth);
        out[i] += smooth * MASTER_GAIN * room * 2.2 * g;
      }
    }
  }

  const bytes = new Uint8Array(44 + length * 2);
  const view = new DataView(bytes.buffer);
  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + length * 2, true);
  writeStr(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, SR, true);
  view.setUint32(28, SR * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, length * 2, true);
  for (let i = 0; i < length; i++) {
    const soft = Math.tanh(out[i] * 1.4) / 1.4;
    const clamped = Math.max(-1, Math.min(1, soft));
    view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
  }
  return bytes;
}
