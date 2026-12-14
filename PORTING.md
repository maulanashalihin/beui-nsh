# Porting be-ui → NSH: complete

**205 / 205 catalog entries ported.** Every be-ui component category has a
working NSH rewrite in this template, each with a live demo in the catalog
app (`previews/`), registered in `lib/catalog.ts` (`ported: true` for all).

Verified: `nsh check .` clean, `nsh build .` warning-free, `nsh test .`
11/11 — including runtime checks for the catalog navigation, search,
LikeButton count roll, share Popover, ToastStack, command palette,
PromptInput send, Plot line chart, Mines reveal, SwipeDeck advance, and a
synthesized sound decoding + playing through native `Sound`.

## By family

| Family | Count | Approach |
|---|---|---|
| motion (Components) | 61/61 | `nsh/base` primitives (Button, Switch, Tabs, Slider, Menu, Dialog, Sheet, Popover, Tree, Table, ColorPicker parts) styled with the brand system; springs via `AnimatedValue`/`createMotion`; gestures via native pan/pinch/responder |
| micro-interactions | 28/28 | `createMotion` presets (heartbeat, popIn, shake, wiggle) + signal state, `Clipboard` for copy |
| agents | 20/20 | Native `List`/`Scroll` scrollers, `TextView` markdown/code, `DiffView`, prompt input on base `Input` |
| charts | 17/17 | `nsh/base/plot` marks (Line/Area/Bar/Pie/Cell/Dot/Rule/Sankey/Treemap) + two Canvas drawings (candlestick, liquidity heatmap) |
| casino | 4/4 | Canvas games (Crash curve, Plinko pegs) + signal state machines (Mines combinatoric payouts, Slide reel) |
| blocks | 26/26 | Dialog+Command palette, Popover forms, pan-gesture decks/lists, picker-based upload, layout-animated morphs |
| sounds | 49/49 | The web WebAudio engine ported to offline PCM synthesis (`lib/synth.ts`): every recipe transcribed call-for-call in `lib/sounds/recipes.ts`, rendered to WAV and played through native `Sound` |

## Web → native deviations worth knowing

- **Icons**: lucide-react has no native equivalent. Text/emoji glyphs
  (✓ ♥ 📌 🗑 ⌕) stand in; SF Symbols exist only on iOS system surfaces.
- **Sounds**: synthesized offline instead of live WebAudio. The convolver
  room becomes darkened echo taps; per-play pitch `vary` renders once and
  caches (NSH caps decoded sounds). Recipes otherwise match 1:1.
- **QR code**: rendered by a QR service image (NSH has no encoder); needs
  network. API is encoder-agnostic if you bundle one later.
- **Shaders**: WGSL fields run natively where shader views exist, with a
  tinted fallback behind them.
- **Fonts**: system sans/mono until font assets are bundled (web uses
  Inter / Plus Jakarta Sans / JetBrains Mono).
- **Hover-only effects** (magnetic, tilt, dock magnification) are pointer
  affordances: they work on desktop/web targets and rest flat on touch.
- **Cylinder carousel**: NSH transform steps have no translateZ, so depth
  is faked with position/scale/opacity — reads the same from the front.
- **Cursor**: declared per component (`cursor-pointer`, `cursor-grab`, …)
  because NSH has no global stylesheet like the web's base layer.

## Adding or changing a component

- Component in `components/<category>/<slug>.tsx`, demo in
  `previews/<category>/<slug>.tsx`, slug in `PORTED` (`lib/catalog.ts`)
  and `DEMOS` (`previews/index.tsx`) — same change.
- Read reactive props in JSX, never destructure them (NSH bindings);
  values computed into `const` in a row body are snapshots — inline
  signal reads in JSX attributes instead.
- `nsh check .` and `nsh test .` green before calling it done.
