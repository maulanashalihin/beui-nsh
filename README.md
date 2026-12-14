# beUI for NSH — template

The [be-ui](https://beui.dev) motion component library, rewritten for
[Native Shell](https://nsh.dev): one TSX codebase, native on macOS, Linux,
Windows, Web, iOS, Android, TUI and GPUI. This repo is a template: a
catalog app (home → category → component, with search and live demos) plus
the ported components under `components/`.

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

## Layout

| Path | What |
|---|---|
| `App.tsx` | Catalog shell: `NavStack` home / category / component pages |
| `lib/catalog.ts` | All 205 be-ui entries (generated from be-ui's registry) |
| `lib/nav.ts` | Routes + `createNavStack` state |
| `lib/ease.ts` | be-ui motion tokens as NSH springs/easings |
| `previews/index.tsx` | Live demo per ported slug |
| `components/motion/` | Ported components (one file per slug) |
| `nsh.json` | App identity + be-ui theme tokens (`cssVars` light/dark) |

## Using a component in your app

Copy the component file (and `lib/ease.ts` / `lib/utils.ts` if it imports
them) into your NSH app, and give your app the same theme tokens from
`nsh.json` — classes like `bg-primary`, `border-border` and `bg-success/10`
resolve against it. Components are controlled like be-ui's web APIs:
pass a signal read (`checked={on()}`) and an `onChange` that sets it.

## Design system

Ported from be-ui's `brand.md`: every control is a pill, floating panels
are `rounded-2xl` with `p-2` and one soft shadow, type scale from
`text-xs` to `text-3xl`, monochrome + `primary` emphasis. Motion tokens in
`lib/ease.ts` keep be-ui's curves and spring physics.
