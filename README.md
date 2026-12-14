# beUI for NSH — template

The [be-ui](https://beui.dev) motion component library, rewritten for
[Native Shell](https://nsh.dev): one TSX codebase, native on macOS, Linux,
Windows, Web, iOS, Android, TUI and GPUI. This repo is a template: a
catalog app (home → category → component, with search and live demos) plus
the 205 ported components under `components/`.

Status: **205 / 205 components ported** — every category (Components,
Micro Interactions, AI Agents, Charts, Casino, Blocks, Sounds) complete.
See [PORTING.md](./PORTING.md) for the per-family approach and the
web → native deviations worth knowing.

## Run it

```sh
nsh run .                  # native window on this machine
nsh run . --target web     # browser
nsh run . --target ios     # iOS simulator (macOS + Xcode)
nsh check .                # type-check (TypeScript 7 native tsc)
nsh test .                 # headless UI tests
nsh package . --target macos   # standalone app
```

Requires the `nsh` binary (0.8.1+): <https://nsh.dev/docs/installation>.

## Use components in your own NSH app

Like be-ui on the web, this is **copy-paste source** — there is no runtime
package to install. Your app owns the code.

### 1. Copy the component (and what it imports)

Components live one file per slug:

```
components/motion/button.tsx        components/charts/line-chart.tsx
components/agents/prompt-input.tsx  components/casino/mines.tsx
components/blocks/command-palette.tsx
components/sounds/<slug>.tsx        (48 tiny play buttons + sound-kit)
```

Copy the file into your app at the same relative path, plus the shared
helpers it imports — simplest is to copy the whole `lib/` folder once:

| Helper | Needed by |
|---|---|
| `lib/ease.ts` | anything animated (spring/easing tokens) |
| `lib/utils.ts` | `cn()` class joining (most components) |
| `lib/controlled.ts` | controlled/uncontrolled toggles & pickers |
| `lib/synth.ts` + `lib/sounds/recipes.ts` + `lib/sounds/play.ts` | all sounds |
| `components/casino/format.ts` | casino + swap/prediction formatting |
| `lib/theme.ts` | theme-toggle only |

If your app layout differs, adjust the relative imports (`../../lib/ease`
→ your path). Imports from `"nsh"`, `"nsh/base"`, `"nsh/base/plot"`,
`"nsh/desktop"` and `"nsh/mobile"` resolve to the runtime — never bundle
or npm-install anything for them.

### 2. Merge the theme into your `nsh.json`

Components style themselves with token classes (`bg-primary`,
`border-border`, `bg-success/10`, `rounded-(--radius)`) and the
`ease-beui-*` curves. Copy both blocks from this repo's `nsh.json` into
yours (merge, don't replace your own tokens):

```json
{
  "theme": { "cssVars": { "light": { "…": "…" }, "dark": { "…": "…" } } },
  "tailwind": { "ease": { "beui-out": [0.16, 1, 0.3, 1] } }
}
```

Without the custom tokens (`success`, `warning`, `danger`, `neon`,
`border-strong`) those classes warn as unknown at build time.

### 3. Compose with signals

Props mirror be-ui's web APIs, but state is NSH signals: pass a signal
read as the value and write it back in the change handler.

```tsx
import { signal, Text } from "nsh";
import { Button } from "./components/motion/button";
import { Switch } from "./components/motion/switch";
import { Select } from "./components/motion/select";

function Settings() {
  const wifi = signal(true);
  const count = signal(0);
  const fruit = signal<string | null>(null);
  return (
    <>
      <Switch checked={wifi()} onCheckedChange={(v) => wifi.set(v)} label="Wi-Fi" />
      <Button onPress={() => count.update((n) => n + 1)}>
        <Text>{`Pressed ${count()}`}</Text>
      </Button>
      <Select
        value={fruit()}
        onChange={(v) => fruit.set(v)}
        placeholder="Choose a fruit"
        items={[
          { value: "apple", label: "Apple" },
          { value: "pear", label: "Pear" },
        ]}
      />
    </>
  );
}
```

Rules that matter (full list in the skill):

- Read props **in JSX** (`checked={props.checked}`), never destructure
  them in the component signature — NSH bindings follow signal reads.
- Values computed into a `const` in a row body are snapshots; inline
  signal reads in JSX attributes instead.
- Text only renders inside `<Text>`; layout defaults to a column;
  `flex` is a row.

### 4. Charts, chat, sounds

```tsx
import { LineChart } from "./components/charts/line-chart";
import { PromptInput } from "./components/agents/prompt-input";
import { playSound } from "./lib/sounds/play";

<LineChart
  title="Weekly revenue"
  series={[{ label: "2026", color: "", data: [{ x: 0, y: 20 }, { x: 1, y: 26 }] }]}
/>

<PromptInput models={[{ id: "fast", label: "Fast" }]} onSubmit={(text) => send(text)} />

void playSound("success");      // any recipe key in lib/sounds/recipes.ts
```

Each component's JSDoc lists its props; its file under `previews/` is a
runnable usage example — copy from there.

### 5. Verify

```sh
nsh check .    # types + token/class resolution
nsh test .     # your tests (see App.test.tsx for the nsh/test pattern)
nsh run .      # see it live; hot reload while you tweak
```

## For coding agents

Install the skill so your agent picks the right component file and wires
the theme/signals correctly:

```bash
npx skills add maulanashalihin/beui-nsh --skill beui-nsh
# publishing the catalog site to Cloudflare Pages:
npx skills add maulanashalihin/beui-nsh --skill beui-nsh-cloudflare
```

(`skills/beui-nsh/SKILL.md` — workflow, picker table, and pitfalls.)

## Layout

| Path | What |
|---|---|
| `App.tsx` | Catalog shell: `NavStack` home / category / component pages |
| `lib/catalog.ts` | All 205 be-ui entries (generated from be-ui's registry) |
| `lib/nav.ts` | Routes + `createNavStack` state |
| `lib/ease.ts` | be-ui motion tokens as NSH springs/easings |
| `lib/synth.ts`, `lib/sounds/` | Offline sound engine + all 48 recipes + `playSound` |
| `previews/<category>/` | Live demo per slug — the usage examples to copy |
| `components/motion|agents|charts|casino|blocks|sounds/` | The components |
| `nsh.json` | App identity + be-ui theme tokens (`cssVars` light/dark) |
| `skills/beui-nsh/SKILL.md` | Agent skill: picker + wiring rules |

## Design system

Ported from be-ui's `brand.md`: every control is a pill, floating panels
are `rounded-2xl` with `p-2` and one soft shadow, type scale from
`text-xs` to `text-3xl`, monochrome + `primary` emphasis. Motion tokens in
`lib/ease.ts` keep be-ui's curves and spring physics. Cursor is declared
per component (`cursor-pointer`, `cursor-grab`) — NSH has no global
stylesheet; on touch targets those classes are no-ops.

## Not yet a package

Components ship as source you copy (like be-ui's registry on the web).
If you want them as an installable NSH module instead, wrap `components/`
+ `lib/` as an `nshm` crate and depend on it with `nsh add --path …` —
the file layout already matches (one file per slug, `nsh`/`nsh/base`
imports only).
