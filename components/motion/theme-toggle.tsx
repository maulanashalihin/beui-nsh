import {
  colorScheme,
  context,
  createMotion,
  effect,
  reduceMotion,
  ScreenTransition,
  setTheme,
  signal,
  Text,
  untracked,
  View,
  windowSize,
  type Accessor,
  type ViewRef,
} from "nsh";
import { Button as BaseButton } from "nsh/base";
import { DARK_THEME, LIGHT_THEME } from "../../lib/theme";
import { SPRING_SWAP } from "../../lib/ease";
import { cn } from "../../lib/utils";

export type ThemeMode = "system" | "dark" | "light";
export type ThemeToggleVariant = "rectangle" | "circle" | "blinds" | "fade";
export type ThemeRevealStart = "bottom-up" | "top-down" | "left-right" | "right-left";

const GLYPH: Record<"light" | "dark", string> = {
  light: "☀",
  dark: "☾",
};

const LABEL: Record<"light" | "dark", string> = {
  light: "Light theme",
  dark: "Dark theme",
};

/** The appearance actually on screen: the forced mode, or the system's
 * while in "system" — so a press always flips to the opposite. */
const resolvedOf = (mode: ThemeMode): "light" | "dark" =>
  mode === "system" ? colorScheme() : mode;

interface ThemeControl {
  mode: Accessor<ThemeMode>;
  setMode: (next: ThemeMode, origin?: [number, number]) => void;
  variant: Accessor<ThemeToggleVariant>;
}

const ThemeContext = context<ThemeControl | null>(null);

const CIRCLE_WGSL = `
struct Uniforms { origin: vec2f }
fn shade(uv: vec2f) -> vec4f {
  let aspect = nsh.size.x / max(nsh.size.y, 1.0);
  let p = vec2f(uv.x * aspect, uv.y);
  let o = vec2f(uniforms.origin.x * aspect, uniforms.origin.y);
  let d = distance(p, o);
  let r = nsh.progress * 1.8;
  let m = smoothstep(r - 0.03, r + 0.03, d);
  return mix(sample_to(uv), sample_from(uv), m);
}`;

const RECT_WGSL = `
struct Uniforms { dir: f32 }
fn shade(uv: vec2f) -> vec4f {
  var c = uv.y;
  if (uniforms.dir > 0.5 && uniforms.dir < 1.5) { c = 1.0 - uv.y; }
  if (uniforms.dir > 1.5 && uniforms.dir < 2.5) { c = uv.x; }
  if (uniforms.dir > 2.5) { c = 1.0 - uv.x; }
  let edge = 1.0 - nsh.progress;
  let m = smoothstep(edge - 0.015, edge + 0.015, c);
  return mix(sample_from(uv), sample_to(uv), m);
}`;

const BLINDS_WGSL = `
fn shade(uv: vec2f) -> vec4f {
  let n = 9.0;
  let x = fract(uv.x * n);
  let col = floor(uv.x * n);
  let local = clamp(nsh.progress * 1.35 - (col / n) * 0.35, 0.0, 1.0);
  let m = smoothstep(local - 0.08, local + 0.08, x);
  return mix(sample_from(uv), sample_to(uv), m);
}`;

const DIR_CODE: Record<ThemeRevealStart, number> = {
  "bottom-up": 0,
  "top-down": 1,
  "left-right": 2,
  "right-left": 3,
};

export interface ThemeSurfaceProps {
  /** Reveal animation when the theme changes. Default: "circle" */
  variant?: ThemeToggleVariant;
  /** Rectangle reveal direction. Default: "bottom-up" */
  start?: ThemeRevealStart;
  /** Circle reveal origin (0..1 of the surface); the toggle measures its own position when pressed. Default: top-right */
  origin?: [number, number];
  /** Transition length in ms. Default: 650 */
  duration?: number;
  children?: import("nsh").JSX.Element;
}

/**
 * The app surface a `ThemeToggle` animates: wraps your root in a
 * `ScreenTransition` so changing the theme reveals the new appearance
 * (circle from the toggle itself, rectangle sweep, blinds, or fade) —
 * the NSH counterpart of the web's View Transitions theme reveal.
 * Place it around your root (`<ThemeSurface><App/></ThemeSurface>`)
 * and put a `<ThemeToggle/>` anywhere inside.
 */
export function ThemeSurface(props: ThemeSurfaceProps) {
  const mode = signal<ThemeMode>("system");
  const transitionValue = signal("system-0");
  const origin = signal<[number, number]>(props.origin ?? [0.92, 0.06]);

  effect(() => {
    const current = mode();
    if (current === "dark") setTheme(DARK_THEME);
    else if (current === "light") setTheme(LIGHT_THEME);
    else setTheme(null);
  });

  const setMode = (next: ThemeMode, fromOrigin?: [number, number]) => {
    if (fromOrigin) origin.set(fromOrigin);
    mode.set(next);
    if (!reduceMotion()) {
      transitionValue.set(`${next}-${Date.now()}`);
    }
    void props.start;
  };

  const variant = (): ThemeToggleVariant => props.variant ?? "circle";
  const control: ThemeControl = {
    mode,
    setMode,
    variant,
  };
  const sourceFor = () =>
    variant() === "circle"
      ? CIRCLE_WGSL
      : variant() === "rectangle"
        ? RECT_WGSL
        : variant() === "blinds"
          ? BLINDS_WGSL
          : undefined;
  const duration = props.duration ?? (variant() === "blinds" ? 700 : variant() === "fade" ? 300 : 650);

  return (
    <ThemeContext.Provider value={control}>
      <ScreenTransition
        value={transitionValue()}
        duration={duration}
        source={sourceFor()}
        fallback="fade"
        uniforms={
          variant() === "circle"
            ? { origin: origin() }
            : variant() === "rectangle"
              ? { dir: DIR_CODE[props.start ?? "bottom-up"] }
              : undefined
        }
      />
      {props.children}
    </ThemeContext.Provider>
  );
}

export interface ThemeToggleProps {
  /** Called with the next mode after a press applies it. */
  onModeChange?: (mode: ThemeMode) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

function ModeGlyph(props: { mode: "light" | "dark" }) {
  const motion = createMotion({ enter: "popIn", spring: SPRING_SWAP, duration: 300 });
  return (
    <Text style={motion.style} class="text-base">
      {GLYPH[props.mode]}
    </Text>
  );
}

/**
 * Flip dark ↔ light in one press (based on the resolved appearance, so
 * the first press from "system" already changes something). Inside a
 * `ThemeSurface` the change plays
 * the surface's reveal animation from this button; standalone it applies
 * instantly via `setTheme`. The glyph swaps with its own pop, so the
 * button reads even mid-transition.
 */
export function ThemeToggle(props: ThemeToggleProps) {
  const control = ThemeContext();
  const internal = signal<ThemeMode>("system");
  const ref = signal<ViewRef | undefined>(undefined);
  const mode = (): ThemeMode => control?.mode() ?? internal();

  const applyStandalone = (next: ThemeMode) => {
    internal.set(next);
    if (next === "dark") setTheme(DARK_THEME);
    else if (next === "light") setTheme(LIGHT_THEME);
    else setTheme(null);
    props.onModeChange?.(next);
  };

  const press = () => {
    const next: ThemeMode = resolvedOf(mode()) === "dark" ? "light" : "dark";
    if (!control) {
      applyStandalone(next);
      return;
    }
    const node = untracked(() => ref());
    const win = windowSize();
    const apply = (fromOrigin?: [number, number]) => {
      control.setMode(next, fromOrigin);
      props.onModeChange?.(next);
    };
    if (node && win.width > 0) {
      void node
        .measure()
        .then((m) => {
          if (!m) {
            apply();
            return;
          }
          const cx = m.pagePosition.x + m.bounds.size.width / 2;
          const cy = m.pagePosition.y + m.bounds.size.height / 2;
          apply([cx / win.width, cy / win.height]);
        })
        .catch(() => apply());
    } else {
      apply();
    }
  };

  return (
    <BaseButton
      ref={ref}
      accessibilityLabel={props.accessibilityLabel ?? `Theme: ${LABEL[resolvedOf(mode())]}`}
      disabled={props.disabled}
      onPress={press}
      class={cn(
        "size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground",
        "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
    >
      <If when={resolvedOf(mode()) === "light"}>
        <ModeGlyph mode="light" />
      </If>
      <If when={resolvedOf(mode()) === "dark"}>
        <ModeGlyph mode="dark" />
      </If>
    </BaseButton>
  );
}
