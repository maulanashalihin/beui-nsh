---
name: beui-nsh-cloudflare
description: Deploy or update the beui-nsh catalog website on Cloudflare Pages. Use when the user asks to publish, deploy, redeploy, or update the website (beui-nsh.pages.dev) — builds the NSH web package with nsh package --target web and deploys the output folder with Wrangler to the existing beui-nsh Pages project, then verifies the live URL.
---

# Deploy beui-nsh to Cloudflare Pages

Production site: https://beui-nsh.pages.dev (Pages project `beui-nsh`,
account `bisnis.maulanashalihin@gmail.com` =
`52bbc9f21c9c1f734f1e10628f3811f3`). The deployable artifact is the
static web package NSH emits — no Worker code, no build server.

## Prerequisites (check, don't assume)

```bash
nsh --version            # 0.8.1+
wrangler whoami          # must show the Bisnis account logged in
```

Two Cloudflare accounts exist on this machine. Always pin the account
explicitly or commands fail with "More than one account available":

```bash
export CLOUDFLARE_ACCOUNT_ID=52bbc9f21c9c1f734f1e10628f3811f3
```

## Steps

Run from the repo root (`beui-nsh/`). Stop at the first failure.

### 1. Verify the source is green

```bash
nsh check .
nsh test .
```

Do not deploy on red. If the user only asked to redeploy unchanged code,
still run `nsh check` (cheap) — skip tests only if they explicitly say so.

### 2. Build the web package

```bash
nsh package . --target web
```

Output: `.nsh/out/beui-nsh/` (~15 MB: `index.html`, hashed JS/Wasm/CSS,
`browser.*/` runtime, manifest). This folder — never the repo root — is
what gets published.

### 3. Prepare the output folder

```bash
printf '/* /index.html 200\n' > .nsh/out/beui-nsh/_redirects
find .nsh/out/beui-nsh \( -name '*.gz' -o -name '*.br' \) -delete   # Cloudflare compresses at the edge; plain files are what index.html references
```

The `_redirects` makes any deep path serve the SPA shell. Pruning the
precompressed variants halves the upload and changes nothing served.

### 4. Create the project once (skip if it exists)

```bash
wrangler pages project create beui-nsh --production-branch=main
```

Creating an existing project errors — that's fine, continue. A deploy
against a missing project fails with API error 8000007 ("Project not
found"); create it, then redeploy.

### 5. Deploy

```bash
wrangler pages deploy .nsh/out/beui-nsh \
  --project-name=beui-nsh --branch=main --commit-dirty=true
```

`--commit-dirty=true` because the working tree normally has ignored
build output (`.nsh/`) Wrangler would otherwise warn about. Success ends
with `Deployment complete!` and a preview URL like
`https://<hash>.beui-nsh.pages.dev`; production is `beui-nsh.pages.dev`.

### 6. Verify the live site

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://beui-nsh.pages.dev/
curl -s https://beui-nsh.pages.dev/ | grep -o "<title>[^<]*</title>"   # expect <title>beui-nsh</title>
curl -s -o /dev/null -w "%{http_code} %{content_type}\n" \
  "https://beui-nsh.pages.dev/$(ls .nsh/out/beui-nsh | grep '\.wasm$' | head -1)"   # expect 200 application/wasm
curl -s -o /dev/null -w "%{http_code}\n" https://beui-nsh.pages.dev/any/deep/path   # expect 200 via _redirects
```

Then open the URL in a browser (or screenshot it) and confirm the
landing hero + live wall render — a 200 alone doesn't prove the Wasm
runtime booted. Report the production URL and the deployment preview URL.

## Useful variants

- **Preview only (no deploy):** `nsh run . --target web` serves the dev
  build at http://127.0.0.1:8790/ with hot reload. Use this to show the
  user changes before publishing.
- **Rollback:** Pages keeps prior deployments; roll back from the
  Cloudflare dashboard (Pages → beui-nsh → Deployments) or redeploy the
  previous build by rebuilding the older commit
  (`git checkout <sha> -- .` in a scratch copy, package, deploy).
- **Custom domain:** attach it in Pages → Custom domains; nothing in the
  artifact changes (all asset URLs are relative).

## Pitfalls

- **Wrong folder = publishing source.** Deploying the repo root would
  expose TSX sources and miss the runtime. Always `.nsh/out/beui-nsh/`.
- **CSP headers:** if anyone adds a Content-Security-Policy (via
  `_headers` or dashboard rules), it must include
  `script-src 'self' 'wasm-unsafe-eval' blob: 'unsafe-inline'` and
  `img-src 'self' blob: data:` or the app will not boot.
- **Wasm MIME:** Cloudflare serves `.wasm` as `application/wasm`
  automatically; keep the extension intact when pruning/renaming files.
- **Artifact is gitignored.** `.nsh/out/` is never committed (hashed
  filenames churn per build). Every deploy rebuilds from source —
  `git status` staying clean after a deploy is expected.
- **Account ambiguity:** without `CLOUDFLARE_ACCOUNT_ID`, both `cf` and
  `wrangler` may refuse or pick the wrong account. Pin it (above) for
  every command in the session.
