# beui-nsh — agent guide

be-ui's motion component library rewritten for Native Shell (NSH): 205
components in TSX, native on macOS, iOS, Android, Windows, Linux, web, TUI
and GPUI. This repo is both the library and its catalog/demo app.
For how downstream apps consume components, see `README.md` and
`skills/beui-nsh/SKILL.md`. For per-family approach and known deviations,
see `PORTING.md`.

## Commands

```bash
nsh check .       # type-check (also regenerates .nsh/types from nsh.json theme)
nsh test .        # headless UI tests (App.test.tsx — interactive flows)
nsh run .         # native window on this machine, hot reload
nsh run . --target web   # browser (dev server on :8790)
nsh build .       # full bundle + class check warnings
nsh package . --target macos   # standalone app
```

Requires the `nsh` CLI (0.8.1+). There is no npm/node step: `nsh` and
`nsh/*` imports are served by the runtime, never bundled. Run
`nsh check .` and `nsh test .` before committing.

## Layout

- `components/motion|agents|charts|casino|blocks|sounds/` — the library,
  one file per catalog slug. Sounds are thin play-buttons over the shared
  synth in `lib/sounds/`.
- `previews/<category>/<slug>.tsx` — live demo per slug; this is the
  usage example people copy. Demos must not import from `components/app`
  equivalents — there are none here; they import the component itself.
- `lib/catalog.ts` — the 205-entry catalog (generated from be-ui's
  registry; `PORTED` set is the completion record).
- `lib/ease.ts` — motion tokens (be-ui curves; springs as
  `{stiffness, damping, mass}`). `lib/controlled.ts` — controlled/
  uncontrolled state helper. `lib/synth.ts` + `lib/sounds/recipes.ts` —
  offline sound engine (WebAudio recipes → WAV bytes → native `Sound`).
- `App.tsx` — catalog shell (`NavStack`: home → category → component).
- `nsh.json` — app identity + the be-ui theme consumers must merge
  (cssVars light/dark + `tailwind.ease`). `lib/theme.ts` mirrors it for
  `setTheme` (theme-toggle); keep the two in sync.

## Adding or changing a component — all in one change

1. Component file + preview demo + slug in `PORTED` (`lib/catalog.ts`)
   and `DEMOS` (`previews/index.tsx`). `nsh check` will not catch a
   missing demo — the catalog page shows "Port pending" instead.
2. Props mirror be-ui's web API where the platform allows; document
   deviations in the component's doc comment.
3. Add/extend a headless test in `App.test.tsx` when the component has
   an interactive flow (navigate the catalog, press/type, assert).
   Sounds: assert via `app.audio()` commands.
4. `nsh check .` + `nsh test .` green. No unknown-class warnings from
   `nsh build .` (they mean a missing theme token).

## NSH rules (hard-won — do not relearn these)

- **Components run once.** State is `signal()`; bindings follow signal
  reads **in JSX**. Read props where used (`checked={props.checked}`);
  never destructure props in the signature — destructured values are
  read once and go stale. Defaults like `props.variant ?? "primary"`
  belong in the JSX too.
- **Snapshots in row bodies.** A value computed into a `const` inside an
  `Each` row (or any component body) is frozen at creation. Inline
  signal reads in JSX attributes (`style`, `class`, `classList`, text
  children) — those become live bindings. If a row needs derived visual
  state, compute it in the attribute expression, not a local.
- **`Each` signatures.** Row fn receives accessors: `item()`, `index()`.
  The `key` fn receives plain values: `(item, index) => ...` with
  `index` a number, not a callable. Keys must be unique per list.
- **Layout is flexbox, column by default; `flex` means row.** Text only
  renders inside `<Text>` — a string in a `<View>` is a build error.
  Line clamping is the `line-clamp-*` class, not a prop. `onLayout`
  payload is `{ bounds: { origin, size } }`. `pointerEvents` is a style
  (`pointer-events-none` class), not a prop. `key` is not a View prop.
- **Animated values** drive opacity/transform/colors only — never
  `width`/`height` (types reject it; use layout animation or scale).
  Springs are `{stiffness, damping, mass}` from `lib/ease.ts`; don't
  invent per-component physics without naming/commenting the token.
- **Behavior from `nsh/base`, look from classes.** Buttons, switches,
  menus, sheets, dialogs, lists, pickers: use the base components (they
  own focus/keyboard/a11y) and style parts with their `*Class` props.
  Never hand-roll press/Escape/outside-click handling.
- **Cursor is per-component.** NSH has no global stylesheet (the web's
  `button { cursor: pointer }` has no equivalent): pressables carry
  `cursor-pointer`, sliders `cursor-grab`, disabled states
  `disabled:cursor-not-allowed`. No-op on touch, correct on desktop/web.
- **Theme tokens, not hex.** Style with token classes (`bg-primary`,
  `text-muted-foreground`, `border-border`, `bg-success/10`). Raw hex
  only for data marks (chart series, casino heat). Custom tokens
  (`success`, `warning`, `danger`, `neon`, `border-strong`) come from
  `nsh.json` — a new token needs entries in both appearances there
  (regenerate types with `nsh check`).
- **Icons are glyphs.** No lucide/icon fonts in NSH: use text glyphs
  (✓ ♥ ⌕ ⌄) or emoji, as existing components do.
- **Sounds are synthesized.** Add recipes to `lib/sounds/recipes.ts`
  (transcribe be-ui's `lib/sounds/<name>.ts` call-for-call), play via
  `lib/sounds/play.ts` `playSound(key)`. Decoded sounds are cached and
  NSH caps the pool (~64) — the 49 recipes + kit fit; don't render
  uncached variants per play.

## Charts

Prefer `nsh/base/plot` marks (Line/Area/Bar/Pie/Cell/Dot/Rule/Sankey/
Treemap) with theme `chart-*` tokens via `token()`. Mark `color` takes a
field name or `(row, index) => string` — there is no direct color prop.
Canvas only where marks can't express it (candlestick, liquidity).
`Plot` needs explicit `style` height/width.

## Testing policy

Keep `App.test.tsx` flows through the catalog (navigate → press/type →
assert texts/audio). Headless runs decode WAV sounds and report them via
`app.audio()`; animations settle on real timers, so `waitFor` animated
values (number rolls) instead of asserting mid-flight.

## Commits

Conventional lowercase prefixes (`feat:`, `fix:`, `docs:`), imperative
subject. No AI attribution lines.
