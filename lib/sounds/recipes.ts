import type { SoundRecipe } from "../synth";

// Every be-ui sound recipe (lib/sounds/*.ts on the web), transcribed call
// for call. `build` runs against the offline synth Voice in lib/synth.ts.

const r = (name: string, duration: number, build: SoundRecipe["build"], extra?: { vary?: number; room?: number }): SoundRecipe => ({
  name,
  duration,
  build,
  vary: extra?.vary,
  room: extra?.room,
});

export const SOUND_RECIPES: Record<string, SoundRecipe> = {
  tap: r("Tap", 0.08, (v) => {
    v.click({ freq: 3600, q: 1.6, decay: 0.004, gain: 0.55 });
    v.strike({ freq: 2150, material: "glass", decay: 0.04, gain: 0.32 });
    v.strike({ freq: 210, material: "wood", bend: 1.25, decay: 0.03, gain: 0.45 });
  }, { vary: 0.04, room: 0.1 }),
  press: r("Press", 0.1, (v) => {
    v.click({ freq: 2800, q: 1.8, decay: 0.005, gain: 0.5 });
    v.click({ freq: 4200, q: 2.5, at: 0.011, decay: 0.003, gain: 0.16 });
    v.strike({ freq: 150, material: "wood", bend: 1.5, decay: 0.07, gain: 0.75 });
    v.strike({ freq: 1250, material: "plastic", decay: 0.022, gain: 0.14 });
  }, { vary: 0.03, room: 0.1 }),
  type: r("Type", 0.05, (v) => {
    v.click({ freq: 3200, q: 1.2, decay: 0.007, gain: 0.55 });
    v.click({ freq: 6200, q: 3, at: 0.005, decay: 0.002, gain: 0.12 });
    v.strike({ freq: 330, material: "wood", bend: 1.2, at: 0.004, decay: 0.025, gain: 0.35 });
  }, { vary: 0.08, room: 0.06 }),
  select: r("Select", 0.05, (v) => {
    v.click({ freq: 4500, q: 2.5, decay: 0.003, gain: 0.45 });
    v.strike({ freq: 1700, material: "metal", decay: 0.028, gain: 0.3 });
    v.strike({ freq: 520, material: "wood", bend: 1.15, decay: 0.012, gain: 0.25 });
  }, { room: 0.08 }),
  "toggle-on": r("Toggle on", 0.1, (v) => {
    v.click({ freq: 2000, q: 1.5, decay: 0.004, gain: 0.22 });
    v.click({ freq: 3800, q: 2, at: 0.024, decay: 0.005, gain: 0.5 });
    v.strike({ freq: 980, material: "plastic", bend: 1.05, at: 0.024, decay: 0.045, gain: 0.5 });
    v.strike({ freq: 190, material: "wood", bend: 1.3, at: 0.024, decay: 0.03, gain: 0.35 });
  }, { room: 0.1 }),
  "toggle-off": r("Toggle off", 0.1, (v) => {
    v.click({ freq: 3800, q: 2, decay: 0.004, gain: 0.22 });
    v.click({ freq: 2000, q: 1.5, at: 0.024, decay: 0.005, gain: 0.5 });
    v.strike({ freq: 640, material: "plastic", bend: 1.05, at: 0.024, decay: 0.045, gain: 0.5 });
    v.strike({ freq: 160, material: "wood", bend: 1.3, at: 0.024, decay: 0.03, gain: 0.35 });
  }, { room: 0.1 }),
  open: r("Open", 0.2, (v) => {
    v.noise({ freq: 600, to: 2600, q: 1.2, attack: 0.035, decay: 0.11, gain: 0.75 });
    v.noise({ freq: 4500, to: 6000, q: 1, attack: 0.03, decay: 0.07, gain: 0.05 });
    v.strike({ freq: 1320, material: "glass", at: 0.05, decay: 0.07, gain: 0.12 });
  }, { room: 0.2 }),
  close: r("Close", 0.16, (v) => {
    v.noise({ freq: 2600, to: 700, q: 1.2, attack: 0.012, decay: 0.09, gain: 0.7 });
    v.click({ freq: 1400, q: 1.2, at: 0.05, decay: 0.006, gain: 0.2 });
    v.strike({ freq: 260, material: "wood", bend: 1.2, at: 0.05, decay: 0.045, gain: 0.3 });
  }, { room: 0.18 }),
  navigate: r("Navigate", 0.1, (v) => {
    v.noise({ freq: 1000, to: 3600, q: 0.7, attack: 0.025, decay: 0.06, gain: 0.55 });
    v.noise({ freq: 5500, q: 1, attack: 0.02, decay: 0.04, gain: 0.04 });
    v.click({ freq: 2400, q: 1.2, at: 0.055, decay: 0.004, gain: 0.08 });
  }, { vary: 0.03, room: 0.15 }),
  success: r("Success", 0.5, (v) => {
    v.click({ freq: 2500, q: 1, decay: 0.004, gain: 0.18 });
    v.strike({ freq: 1047, material: "mallet", decay: 0.28, gain: 0.5 });
    v.click({ freq: 2500, q: 1, at: 0.085, decay: 0.004, gain: 0.18 });
    v.strike({ freq: 1568, material: "mallet", at: 0.085, decay: 0.38, gain: 0.5 });
  }, { room: 0.25 }),
  error: r("Error", 0.35, (v) => {
    for (const [at, freq, decay] of [[0, 330, 0.12], [0.1, 262, 0.2]] as const) {
      v.click({ freq: 1200, q: 1, at, decay: 0.006, gain: 0.28 });
      v.strike({ freq, material: "wood", bend: 1.08, at, decay, gain: 0.5 });
      v.tone({ freq: freq * 1.012, at, decay: decay * 0.8, gain: 0.18 });
      v.tone({ freq: freq / 2, bend: 1.2, at, decay: decay * 0.5, gain: 0.22 });
    }
  }, { room: 0.15 }),
  warning: r("Warning", 0.3, (v) => {
    for (const at of [0, 0.12]) {
      v.click({ freq: 2200, q: 1.4, at, decay: 0.004, gain: 0.22 });
      v.strike({ freq: 740, material: "glass", at, decay: 0.1, gain: 0.45 });
    }
  }, { room: 0.18 }),
  notify: r("Notify", 0.55, (v) => {
    v.click({ freq: 5000, q: 1.5, decay: 0.003, gain: 0.16 });
    v.strike({ freq: 1568, material: "bell", bend: 1.004, decay: 0.48, gain: 0.42 });
    v.tone({ freq: 1573, decay: 0.45, gain: 0.2 });
  }, { room: 0.3 }),
  copy: r("Copy", 0.1, (v) => {
    v.click({ freq: 4200, q: 2, decay: 0.003, gain: 0.3 });
    v.strike({ freq: 1900, material: "glass", decay: 0.03, gain: 0.4 });
    v.click({ freq: 5000, q: 2, at: 0.055, decay: 0.003, gain: 0.3 });
    v.strike({ freq: 2500, material: "glass", at: 0.055, decay: 0.035, gain: 0.4 });
  }, { room: 0.1 }),
  delete: r("Delete", 0.2, (v) => {
    for (let i = 0; i < 7; i++) {
      const at = i * 0.016 + Math.random() * 0.012;
      v.click({ freq: 3000 - i * 300, q: 1.2, at, decay: 0.006 + Math.random() * 0.006, gain: 0.7 - i * 0.07 });
    }
    v.noise({ filter: "lowpass", freq: 2200, to: 300, q: 0.7, attack: 0.005, decay: 0.14, gain: 0.5 });
    v.tone({ freq: 240, to: 110, attack: 0.004, decay: 0.12, gain: 0.35 });
  }, { room: 0.15 }),
  drop: r("Drop", 0.14, (v) => {
    v.click({ freq: 1500, q: 1, decay: 0.005, gain: 0.18 });
    v.noise({ filter: "lowpass", freq: 700, attack: 0.001, decay: 0.03, gain: 0.35 });
    v.strike({ freq: 140, material: "wood", bend: 1.4, decay: 0.09, gain: 0.9 });
    v.click({ freq: 1500, q: 1, at: 0.075, decay: 0.004, gain: 0.07 });
    v.strike({ freq: 150, material: "wood", bend: 1.3, at: 0.075, decay: 0.05, gain: 0.3 });
  }, { room: 0.12 }),
  tick: r("Tick", 0.02, (v) => {
    v.click({ freq: 5000, q: 3, decay: 0.0025, gain: 0.4 });
    v.strike({ freq: 3400, material: "metal", decay: 0.01, gain: 0.32 });
  }, { vary: 0.02, room: 0 }),
  bell: r("Bell", 0.5, (v) => {
    v.click({ freq: 3800, q: 1.4, decay: 0.003, gain: 0.18 });
    v.strike({ freq: 659.25, material: "bell", bend: 1.003, decay: 0.45, gain: 0.5 });
    v.tone({ freq: 1318.5, decay: 0.3, gain: 0.25 });
    v.tone({ freq: 1977.75, decay: 0.18, gain: 0.12 });
  }, { room: 0.32 }),
  bubble: r("Bubble", 0.07, (v) => {
    v.click({ freq: 1600, q: 1.2, decay: 0.003, gain: 0.25 });
    v.tone({ freq: 420, to: 1650, glide: 0.045, decay: 0.055, gain: 0.65 });
  }, { vary: 0.04, room: 0.1 }),
  burst: r("Burst", 0.28, (v) => {
    for (const [at, freq, gain] of [[0.0, 750, 0.4], [0.035, 1150, 0.45], [0.07, 1650, 0.5]] as const) {
      v.click({ freq: 3500, q: 1.5, at, decay: 0.003, gain: 0.18 });
      v.strike({ freq, material: "mallet", at, decay: 0.14, gain });
    }
  }, { room: 0.25 }),
  buzz: r("Buzz", 0.09, (v) => {
    v.tone({ type: "sawtooth", freq: 125, attack: 0.004, decay: 0.075, gain: 0.35 });
    v.strike({ freq: 95, material: "wood", decay: 0.07, gain: 0.4 });
  }, { room: 0.05 }),
  camera: r("Camera", 0.12, (v) => {
    v.click({ freq: 2800, q: 1.4, decay: 0.005, gain: 0.5 });
    v.strike({ freq: 320, material: "plastic", decay: 0.02, gain: 0.35 });
    v.click({ freq: 1600, q: 1.2, at: 0.038, decay: 0.008, gain: 0.65 });
    v.strike({ freq: 850, material: "metal", at: 0.038, decay: 0.045, gain: 0.45 });
  }, { vary: 0.03, room: 0.15 }),
  check: r("Check", 0.12, (v) => {
    v.click({ freq: 3200, q: 1.6, decay: 0.004, gain: 0.45 });
    v.strike({ freq: 520, material: "wood", decay: 0.04, gain: 0.5 });
    v.click({ freq: 4800, q: 1.8, at: 0.04, decay: 0.003, gain: 0.4 });
    v.strike({ freq: 980, material: "mallet", at: 0.04, decay: 0.06, gain: 0.55 });
  }, { vary: 0.03, room: 0.1 }),
  chime: r("Chime", 0.4, (v) => {
    for (const [at, freq] of [[0.0, 880], [0.035, 1108.7], [0.07, 1318.5]] as const) {
      v.click({ freq: 4500, q: 1.2, at, decay: 0.003, gain: 0.15 });
      v.strike({ freq, material: "bell", at, decay: 0.32, gain: 0.4 });
    }
  }, { room: 0.3 }),
  coin: r("Coin", 0.45, (v) => {
    v.click({ freq: 4800, q: 2.5, decay: 0.003, gain: 0.35 });
    v.strike({ freq: 2800, material: "bell", decay: 0.38, gain: 0.5 });
    v.tone({ freq: 3400, decay: 0.28, gain: 0.35 });
  }, { vary: 0.02, room: 0.28 }),
  collapse: r("Collapse", 0.13, (v) => {
    v.noise({ filter: "lowpass", freq: 1200, to: 350, attack: 0.008, decay: 0.09, gain: 0.4 });
    v.tone({ freq: 520, to: 200, decay: 0.08, gain: 0.28 });
    v.click({ freq: 1400, q: 1.2, at: 0.065, decay: 0.005, gain: 0.25 });
    v.strike({ freq: 220, material: "wood", at: 0.065, decay: 0.04, gain: 0.35 });
  }, { room: 0.14 }),
  connect: r("Connect", 0.25, (v) => {
    v.click({ freq: 2200, q: 1.5, decay: 0.004, gain: 0.3 });
    v.tone({ freq: 440, attack: 0.005, decay: 0.08, gain: 0.4 });
    v.click({ freq: 3600, q: 1.8, at: 0.06, decay: 0.003, gain: 0.35 });
    v.strike({ freq: 880, material: "metal", at: 0.06, decay: 0.16, gain: 0.5 });
  }, { room: 0.18 }),
  disconnect: r("Disconnect", 0.18, (v) => {
    v.click({ freq: 3200, q: 1.4, decay: 0.004, gain: 0.35 });
    v.strike({ freq: 660, material: "plastic", decay: 0.05, gain: 0.45 });
    v.click({ freq: 1800, q: 1.2, at: 0.05, decay: 0.005, gain: 0.3 });
    v.strike({ freq: 330, material: "wood", at: 0.05, decay: 0.08, gain: 0.5 });
  }, { room: 0.14 }),
  dismiss: r("Dismiss", 0.14, (v) => {
    v.noise({ filter: "bandpass", freq: 2200, to: 500, q: 0.9, decay: 0.09, gain: 0.5 });
    v.tone({ freq: 620, to: 180, decay: 0.08, gain: 0.3 });
  }, { room: 0.1 }),
  dock: r("Dock", 0.11, (v) => {
    v.click({ freq: 2200, q: 1.2, decay: 0.004, gain: 0.35 });
    v.strike({ freq: 210, material: "wood", bend: 1.3, decay: 0.05, gain: 0.65 });
    v.strike({ freq: 950, material: "metal", decay: 0.03, gain: 0.35 });
  }, { room: 0.1 }),
  expand: r("Expand", 0.15, (v) => {
    v.noise({ filter: "lowpass", freq: 400, to: 1400, attack: 0.02, decay: 0.11, gain: 0.4 });
    v.tone({ freq: 220, to: 520, attack: 0.015, decay: 0.12, gain: 0.3 });
  }, { room: 0.15 }),
  heart: r("Heart", 0.3, (v) => {
    v.click({ freq: 600, q: 0.8, decay: 0.008, gain: 0.3 });
    v.strike({ freq: 72, material: "wood", decay: 0.08, gain: 0.75 });
    v.click({ freq: 700, q: 0.8, at: 0.08, decay: 0.008, gain: 0.3 });
    v.strike({ freq: 88, material: "wood", at: 0.08, decay: 0.1, gain: 0.7 });
  }, { room: 0.18 }),
  lift: r("Lift", 0.1, (v) => {
    v.click({ freq: 2400, q: 1.2, decay: 0.004, gain: 0.35 });
    v.strike({ freq: 160, material: "wood", bend: 1.25, decay: 0.05, gain: 0.5 });
    v.tone({ freq: 180, to: 340, attack: 0.005, decay: 0.06, gain: 0.25 });
  }, { vary: 0.03, room: 0.08 }),
  lock: r("Lock", 0.12, (v) => {
    v.click({ freq: 3400, q: 1.8, decay: 0.004, gain: 0.45 });
    v.strike({ freq: 1950, material: "metal", decay: 0.03, gain: 0.5 });
    v.strike({ freq: 160, material: "wood", bend: 1.3, decay: 0.06, gain: 0.7 });
  }, { room: 0.14 }),
  ping: r("Ping", 0.35, (v) => {
    v.click({ freq: 6000, q: 2, decay: 0.002, gain: 0.2 });
    v.strike({ freq: 2349, material: "bell", decay: 0.3, gain: 0.45 });
    v.tone({ freq: 4698, decay: 0.15, gain: 0.15 });
  }, { room: 0.25 }),
  pop: r("Pop", 0.06, (v) => {
    v.click({ freq: 1800, q: 1, decay: 0.003, gain: 0.3 });
    v.tone({ freq: 220, to: 750, glide: 0.035, decay: 0.04, gain: 0.65 });
  }, { vary: 0.04, room: 0.08 }),
  receive: r("Receive", 0.32, (v) => {
    v.click({ freq: 4000, q: 1.2, decay: 0.003, gain: 0.18 });
    v.strike({ freq: 1318.5, material: "mallet", decay: 0.18, gain: 0.45 });
    v.click({ freq: 3500, q: 1.2, at: 0.065, decay: 0.003, gain: 0.18 });
    v.strike({ freq: 880, material: "mallet", at: 0.065, decay: 0.24, gain: 0.5 });
  }, { room: 0.22 }),
  refresh: r("Refresh", 0.28, (v) => {
    v.tone({ freq: 440, to: 880, attack: 0.005, decay: 0.08, gain: 0.35 });
    v.click({ freq: 3600, q: 1.5, at: 0.09, decay: 0.003, gain: 0.2 });
    v.strike({ freq: 1318.5, material: "bell", at: 0.09, decay: 0.18, gain: 0.45 });
  }, { room: 0.2 }),
  reveal: r("Reveal", 0.22, (v) => {
    v.click({ freq: 4200, q: 1.8, decay: 0.003, gain: 0.25 });
    v.tone({ freq: 587.3, to: 1174.6, glide: 0.08, attack: 0.01, decay: 0.14, gain: 0.45 });
    v.strike({ freq: 1760, material: "glass", at: 0.06, decay: 0.14, gain: 0.4 });
  }, { room: 0.2 }),
  send: r("Send", 0.18, (v) => {
    v.noise({ filter: "bandpass", freq: 800, to: 2800, q: 1, decay: 0.12, gain: 0.5 });
    v.tone({ freq: 440, to: 1200, attack: 0.01, decay: 0.1, gain: 0.35 });
    v.click({ freq: 3800, q: 1.5, at: 0.09, decay: 0.004, gain: 0.25 });
  }, { room: 0.15 }),
  shutter: r("Shutter", 0.09, (v) => {
    v.click({ freq: 4400, q: 2, decay: 0.003, gain: 0.55 });
    v.strike({ freq: 1850, material: "metal", decay: 0.025, gain: 0.4 });
    v.click({ freq: 2800, q: 1.4, at: 0.028, decay: 0.004, gain: 0.45 });
    v.strike({ freq: 950, material: "metal", at: 0.028, decay: 0.04, gain: 0.45 });
  }, { vary: 0.02, room: 0.12 }),
  snap: r("Snap", 0.05, (v) => {
    v.click({ freq: 4200, q: 2, decay: 0.003, gain: 0.55 });
    v.strike({ freq: 1200, material: "plastic", decay: 0.025, gain: 0.4 });
    v.strike({ freq: 320, material: "wood", bend: 1.2, decay: 0.03, gain: 0.45 });
  }, { vary: 0.02, room: 0.08 }),
  star: r("Star", 0.4, (v) => {
    v.click({ freq: 5200, q: 2, decay: 0.003, gain: 0.25 });
    v.strike({ freq: 1760, material: "bell", decay: 0.35, gain: 0.5 });
    v.strike({ freq: 2637, material: "bell", at: 0.03, decay: 0.32, gain: 0.4 });
    v.tone({ freq: 3520, at: 0.03, decay: 0.2, gain: 0.2 });
  }, { room: 0.28 }),
  swipe: r("Swipe", 0.12, (v) => {
    v.noise({ filter: "bandpass", freq: 1600, to: 600, q: 0.8, decay: 0.1, gain: 0.45 });
    v.tone({ freq: 380, to: 160, attack: 0.005, decay: 0.08, gain: 0.25 });
  }, { vary: 0.04, room: 0.1 }),
  switch: r("Switch", 0.07, (v) => {
    v.click({ freq: 2600, q: 1.5, decay: 0.004, gain: 0.45 });
    v.strike({ freq: 720, material: "plastic", decay: 0.02, gain: 0.35 });
    v.click({ freq: 3800, q: 1.8, at: 0.022, decay: 0.004, gain: 0.5 });
    v.strike({ freq: 1400, material: "plastic", at: 0.022, decay: 0.03, gain: 0.4 });
  }, { vary: 0.03, room: 0.1 }),
  timer: r("Timer", 0.06, (v) => {
    v.click({ freq: 3600, q: 2, decay: 0.003, gain: 0.5 });
    v.strike({ freq: 780, material: "wood", bend: 1.15, decay: 0.03, gain: 0.65 });
  }, { room: 0 }),
  trash: r("Trash", 0.18, (v) => {
    v.click({ freq: 1800, q: 1, decay: 0.006, gain: 0.35 });
    v.noise({ filter: "bandpass", freq: 1200, to: 400, decay: 0.08, gain: 0.4 });
    v.strike({ freq: 320, material: "wood", bend: 1.3, decay: 0.09, gain: 0.6 });
    v.strike({ freq: 140, material: "metal", at: 0.03, decay: 0.06, gain: 0.3 });
  }, { room: 0.15 }),
  unlock: r("Unlock", 0.14, (v) => {
    v.click({ freq: 2200, q: 1.6, at: 0.01, decay: 0.004, gain: 0.4 });
    v.strike({ freq: 1800, material: "metal", at: 0.01, decay: 0.025, gain: 0.35 });
    v.click({ freq: 3600, q: 2, at: 0.032, decay: 0.004, gain: 0.5 });
    v.strike({ freq: 2400, material: "metal", at: 0.032, decay: 0.035, gain: 0.45 });
  }, { room: 0.12 }),
  whisper: r("Whisper", 0.08, (v) => {
    v.noise({ filter: "lowpass", freq: 1100, attack: 0.008, decay: 0.05, gain: 0.25 });
    v.strike({ freq: 480, material: "plastic", decay: 0.025, gain: 0.2 });
  }, { vary: 0.03, room: 0.06 }),
};

/** Catalog slug → recipe key (toggle carries both directions). */
export const SOUND_SLUG_TO_KEY: Record<string, string> = {
  "tap-sound": "tap",
  "press-sound": "press",
  "type-sound": "type",
  "select-sound": "select",
  "toggle-sound": "toggle-on",
  "open-sound": "open",
  "close-sound": "close",
  "navigate-sound": "navigate",
  "success-sound": "success",
  "error-sound": "error",
  "warning-sound": "warning",
  "notify-sound": "notify",
  "copy-sound": "copy",
  "delete-sound": "delete",
  "drop-sound": "drop",
  "tick-sound": "tick",
  "bell-sound": "bell",
  "bubble-sound": "bubble",
  "burst-sound": "burst",
  "buzz-sound": "buzz",
  "camera-sound": "camera",
  "check-sound": "check",
  "chime-sound": "chime",
  "coin-sound": "coin",
  "collapse-sound": "collapse",
  "connect-sound": "connect",
  "disconnect-sound": "disconnect",
  "dismiss-sound": "dismiss",
  "dock-sound": "dock",
  "expand-sound": "expand",
  "heart-sound": "heart",
  "lift-sound": "lift",
  "lock-sound": "lock",
  "ping-sound": "ping",
  "pop-sound": "pop",
  "receive-sound": "receive",
  "refresh-sound": "refresh",
  "reveal-sound": "reveal",
  "send-sound": "send",
  "shutter-sound": "shutter",
  "snap-sound": "snap",
  "star-sound": "star",
  "swipe-sound": "swipe",
  "switch-sound": "switch",
  "timer-sound": "timer",
  "trash-sound": "trash",
  "unlock-sound": "unlock",
  "whisper-sound": "whisper",
};
