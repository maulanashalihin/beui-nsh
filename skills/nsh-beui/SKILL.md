---
name: nsh-beui
description: Pick and copy beUI components rewritten for Native Shell (NSH) into an NSH TSX app. Use when building native NSH UI — buttons, switches, tabs, menus, sheets, dialogs, toasts, charts, chat/agent interfaces, casino games, or synthesized interface sounds — on macOS, iOS, Android, Windows, Linux, web or TUI targets. Maps requests to exact component files in components/ instead of inventing custom widgets.
---

# beUI for NSH

be-ui's motion library rewritten for Native Shell: copy-paste TSX source,
native on every platform. There is no runtime package — the component
files (plus the theme in `nsh.json`) become part of the user's app.

Source: https://github.com/maulanashalihin/nsh-beui — work from a clone
of that repo (or from the `nsh-beui` folder inside it) so the `components/`,
`previews/`, `lib/` and `nsh.json` paths below resolve. Install this
skill with `npx skills add maulanashalihin/nsh-beui --skill nsh-beui`.

## Workflow

1. **Find the component.** Search `lib/catalog.ts` by slug/name, or use
   the picker table below. Read the component file in `components/`
   (its JSDoc is the API) and its demo in `previews/<category>/<slug>.tsx`
   (the canonical usage to copy).
2. **Copy files.** Copy the component file into the app at the matching
   relative path, plus its `lib/` imports (`lib/ease.ts`, `lib/utils.ts`,
   `lib/controlled.ts`; sounds also need `lib/synth.ts` +
   `lib/sounds/recipes.ts` + `lib/sounds/play.ts`; casino needs
   `components/casino/format.ts`). Adjust relative imports if the app
   layout differs. Never add npm/React/DOM imports — only `"nsh"`,
   `"nsh/base"`, `"nsh/base/plot"`, `"nsh/desktop"`, `"nsh/mobile"`.
3. **Merge the theme.** Copy `"theme"` (cssVars light/dark) and
   `"tailwind".ease` from this repo's `nsh.json` into the app's
   `nsh.json`. Without them, token classes (`bg-primary`, `bg-success/10`,
   `border-strong`) warn as unknown.
4. **Wire signals.** Components are controlled like be-ui's web APIs but
   with NSH signals: `checked={on()}` + `onCheckedChange={(v) => on.set(v)}`.
   Read props inside JSX — never destructure props in the signature.
   Values computed into a `const` in a component/row body are one-time
   snapshots; inline signal reads in JSX attributes (they become live
   bindings). `If`/`Each` are globals, no import.
5. **Verify.** `nsh check .` then `nsh test .` (write an `nsh/test` case
   that opens the app and presses/types the flow, like `App.test.tsx`).
   Unknown-class warnings at bundle time mean a missing theme token.

## Picker

| User asks for | Copy this file | Avoid |
| --- | --- | --- |
| Button (variants, loading/success states) | `components/motion/button.tsx` | hand-rolled press views |
| Toggle switch / checkbox / radio / slider | `motion/switch.tsx`, `checkbox.tsx`, `radio.tsx`, `range-slider.tsx` | `View` + `onPress` re-implementations |
| Tabs with traveling pill | `motion/tabs.tsx` or `motion/shared-layout-bg.tsx` | custom indicator math |
| Accordion / collapsible FAQ | `motion/accordion.tsx` (`bouncy-accordion.tsx` for spring overshoot) | height animations by hand |
| Dropdown / context menu | `motion/dropdown-menu.tsx`, `motion/context-menu.tsx` | popover + buttons as a menu |
| Modal dialog | `motion/morphing-modal.tsx`, `center-morph-modal.tsx` | raw `Dialog` styling from scratch |
| Bottom sheet / side drawer | `motion/bottom-sheet.tsx`, `motion/drawer.tsx` | `Dialog` with sheet styling |
| Toasts / snackbar | `motion/animated-toast-stack.tsx` (`toast()` + `<Toaster/>`) | notification-stack |
| Expanding notification inbox | `blocks/notification-stack.tsx` | `animated-toast-stack` |
| App sidebar (collapsing) | `motion/animated-sidebar.tsx` | `bounce-sidebar` (icon rail only) |
| AI chat sidebar | `agents/ai-sidebar.tsx`, whole shell `agents/chat-app.tsx` | animated-sidebar |
| Chat thread that follows output | `agents/message-scroller.tsx` + `agents/message.tsx` | custom scroll math |
| Chat composer | `agents/prompt-input.tsx` | `Input` + custom send row |
| Streaming answer | `agents/streaming-response.tsx` | interval-slicing text yourself |
| To-dos / agent activity | `agents/todo-list.tsx`, `agents/agent-activity.tsx` | bespoke lists |
| Tool approval / results | `agents/tool-approval.tsx`, `agents/tool-result.tsx`, `agents/approval-card.tsx` | alert boxes |
| Code block / diff | `agents/code-block.tsx`, `agents/file-diff.tsx` | mono `Text` with manual colors |
| Any chart (line/bar/donut/…) | `components/charts/<slug>.tsx` (Plot-based) | Canvas unless candlestick/heatmap |
| Crash / Mines / Plinko / Slide game | `components/casino/<slug>.tsx` | re-deriving payout math |
| Command palette (⌘K) | `blocks/command-palette.tsx` | Dialog + filter list by hand |
| OTP code entry | `blocks/otp-input.tsx` | six separate inputs |
| Signup / feedback forms | `blocks/signup-form.tsx`, `blocks/feedback-widget.tsx` | ad-hoc form state |
| Token swap widget | `blocks/swap.tsx` | hand-rolled quote math |
| Interface sounds | `components/sounds/<slug>.tsx` or `lib/sounds/play.ts` `playSound("press")` | bundling audio files |
| Marquee / text effects | `motion/marquee.tsx`, `motion/text-animation.tsx`, `motion/wave-reveal.tsx` | CSS-style keyframes (none exist) |
| 404 page | `blocks/not-found.tsx` | custom oversized type |

## Rules

- **Signals, not hooks.** No React, no DOM, no `useState`. Component
  bodies run once; bindings follow signal reads in JSX.
- **Base components own behavior.** Prefer `nsh/base` (focus, keyboard,
  a11y, menus, sheets) styled with be-ui classes over raw `View` press
  handlers. Pressable rows get `cursor-pointer` (grab for sliders).
- **Tokens, not hex.** Style with theme classes (`bg-primary`,
  `text-muted-foreground`, `border-border`); tokens follow dark mode.
  Raw hex only for data marks (chart series, casino heat, avatars).
- **Icons are glyphs.** Lucide has no native font here: use text glyphs
  (✓ ♥ ⌕ ⌄) or emoji as these components do. SF Symbols exist only on
  iOS system surfaces (header items, desktop menus).
- **Sounds are synthesized.** `playSound(key)` renders the recipe to WAV
  and plays it natively; keys are in `lib/sounds/recipes.ts`. Needs a
  user gesture on web (a press is one).
- **QR is remote.** `motion/qr-code.tsx` loads a QR-service image;
  needs network. Everything else works offline.
- **Verify before done.** `nsh check .` clean and a headless `nsh test`
  exercising the flow (press/type) — not just types.

## Layout of this repo

- `components/motion|agents|charts|casino|blocks|sounds/` — the library,
  one file per catalog slug; sounds are tiny play buttons over
  `lib/sounds/recipes.ts` (+ `sound-kit`).
- `previews/<category>/<slug>.tsx` — runnable usage per component.
- `lib/catalog.ts` — all 205 entries with be-ui source paths.
- `lib/ease.ts` — spring/easing tokens; `lib/synth.ts` — sound engine.
- `nsh.json` — the theme to merge into consuming apps.
