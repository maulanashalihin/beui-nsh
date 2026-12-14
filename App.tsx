import { createMotion, mount, openUrl, Scroll, signal, Text, View, type JSX } from "nsh";
import { Input, NavPage, NavStack } from "nsh/base";
import { catalog, catalogEntry, portedCount, totalCount, type CatalogCategory, type CatalogEntry } from "./lib/catalog";
import { nav, type Route } from "./lib/nav";
import { DEMOS } from "./previews/index";
import { Button } from "./components/motion/button";
import { ThemeSurface, ThemeToggle } from "./components/motion/theme-toggle";
import { Marquee } from "./components/motion/marquee";

const REPO_URL = "https://github.com/maulanashalihin/beui-nsh";

function Rise(props: { delay?: number; children?: JSX.Element }) {
  const motion = createMotion({ enter: "fadeInUp", delay: props.delay ?? 0, duration: 520 });
  return <View style={motion.style}>{props.children}</View>;
}

function Header(props: { title: string }) {
  return (
    <View class="h-12 flex-row items-center gap-3 border-b border-border bg-background px-4">
      <If when={nav.routes().length > 1}>
        <Text
          role="button"
          onPress={() => nav.pop()}
          class="cursor-pointer text-sm font-medium text-primary active:opacity-60"
        >
          {"‹ Back"}
        </Text>
      </If>
      <Text class="text-base font-medium text-foreground">{props.title}</Text>
      <View class="flex-1" />
      <ThemeToggle className="size-9 border-border bg-card" />
      <View
        role="button"
        accessibilityLabel="GitHub repository"
        onPress={() => void openUrl(REPO_URL)}
        class="cursor-pointer flex-row items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 hover:bg-muted active:bg-muted"
      >
        <Text class="text-xs font-medium text-foreground">{"GitHub"}</Text>
        <Text class="text-[11px] text-muted-foreground">{"↗"}</Text>
      </View>
    </View>
  );
}

function SectionHeading(props: { title: string; sub?: string }) {
  return (
    <View class="gap-1">
      <Text class="text-xl font-medium tracking-tight text-foreground">{props.title}</Text>
      {props.sub ? <Text class="text-sm text-muted-foreground">{props.sub}</Text> : null}
    </View>
  );
}

function Stat(props: { value: string; label: string }) {
  return (
    <View class="gap-0.5">
      <Text class="text-2xl font-semibold tracking-tight tabular-nums text-foreground">{props.value}</Text>
      <Text class="text-xs text-muted-foreground">{props.label}</Text>
    </View>
  );
}

const WALL_PICKS = ["button", "tabs", "switch", "sparkline", "like-button", "animated-number", "donut-chart", "accordion"];

function WallCard(props: { slug: string }) {
  const Demo = DEMOS[props.slug];
  const entry = catalogEntry(props.slug);
  if (!Demo || !entry) return null;
  return (
    <View
      role="button"
      accessibilityLabel={entry.name}
      onPress={() => nav.push({ name: "component", slug: props.slug })}
      class="flex-1 cursor-pointer"
    >
      <View class="rounded-3xl border border-border bg-card p-2 transition-colors hover:border-border-strong">
        <View class="h-44 items-center justify-center overflow-hidden rounded-2xl bg-background px-3 py-3">
          <Demo />
        </View>
      </View>
      <View class="flex-row items-center justify-between px-1 pt-2">
        <Text class="text-sm font-medium text-foreground">{entry.name}</Text>
        <Text class="text-sm text-muted-foreground">{"›"}</Text>
      </View>
    </View>
  );
}

function EntryRow(props: { entry: CatalogEntry }) {
  return (
    <View
      onPress={() => nav.push({ name: "component", slug: props.entry.slug })}
      class="flex-row cursor-pointer items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 hover:bg-muted active:bg-muted"
    >
      <View class="flex-1 gap-0.5 pr-3">
        <Text class="text-sm font-medium text-card-foreground">{props.entry.name}</Text>
        <Text class="text-xs text-muted-foreground line-clamp-1">
          {props.entry.description}
        </Text>
      </View>
      <View class="rounded-full bg-success/15 px-2 py-0.5">
        <Text class="text-[11px] font-medium text-success">{"Ported"}</Text>
      </View>
      <Text class="pl-2 text-base text-muted-foreground">{"›"}</Text>
    </View>
  );
}

const CATEGORY_GLYPH: Record<string, string> = {
  motion: "✦",
  charts: "▤",
  casino: "♠",
  "micro-interactions": "♥",
  sounds: "♪",
  agents: "❖",
  blocks: "▦",
};

function CategoryCard(props: { category: CatalogCategory }) {
  const c = props.category;
  return (
    <View
      role="button"
      accessibilityLabel={c.name}
      onPress={() => nav.push({ name: "category", category: c.slug })}
      class="flex-row cursor-pointer items-center gap-4 rounded-3xl border border-border bg-card p-4 hover:bg-muted active:bg-muted"
    >
      <View class="size-11 shrink-0 items-center justify-center rounded-2xl bg-muted">
        <Text class="text-lg text-foreground">{CATEGORY_GLYPH[c.slug] ?? "◆"}</Text>
      </View>
      <View class="flex-1 gap-0.5 pr-2">
        <Text class="text-base font-medium text-card-foreground">{c.name}</Text>
        <Text class="text-sm text-muted-foreground line-clamp-2">{c.description}</Text>
      </View>
      <View class="rounded-full bg-muted px-2.5 py-1">
        <Text class="text-xs font-medium tabular-nums text-muted-foreground">
          {`${c.components.length}`}
        </Text>
      </View>
      <Text class="text-base text-muted-foreground">{"›"}</Text>
    </View>
  );
}

function Home() {
  const query = signal("");
  const results = () => {
    const q = query().trim().toLowerCase();
    if (!q) return [];
    return catalog
      .flatMap((category) => category.components)
      .filter(
        (entry) =>
          entry.name.toLowerCase().includes(q) || entry.slug.includes(q),
      )
      .slice(0, 30);
  };
  const searching = () => query().trim().length > 0;
  const wallPairs: string[][] = [];
  for (let i = 0; i < WALL_PICKS.length; i += 2) wallPairs.push(WALL_PICKS.slice(i, i + 2));

  return (
    <NavPage title="beUI for NSH" header={<Header title="beUI for NSH" />}>
      <Scroll style={{ flex: 1 }} class="bg-background">
        <View class="mx-auto w-full max-w-4xl gap-10 px-5 pt-10 pb-[calc(env(safe-area-inset-bottom)+40px)]">
          {/* Hero */}
          <View class="items-start gap-5 pt-4">
            <Rise>
              <View class="flex-row items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
                <View class="size-1.5 rounded-full bg-success" />
                <Text class="text-xs font-medium text-muted-foreground">
                  {`${portedCount()} of ${totalCount()} components · 8 platforms · 1 codebase`}
                </Text>
              </View>
            </Rise>
            <Rise delay={80}>
              <Text class="text-5xl leading-[52px] font-semibold tracking-tight text-foreground">
                {"Interfaces that\nmove with intent."}
              </Text>
            </Rise>
            <Rise delay={160}>
              <Text class="max-w-xl text-[15px] leading-6 text-muted-foreground">
                beUI brings motion to everyday product interfaces — buttons,
                navigation, menus, charts, AI conversations and games. This is
                the whole library rewritten for Native Shell: write TSX once,
                ship native clients that keep pace with Rust.
              </Text>
            </Rise>
            <Rise delay={240}>
              <View class="flex-row flex-wrap items-center gap-2.5">
                <Button onPress={() => nav.push({ name: "category", category: "motion" })}>
                  <Text>Browse components</Text>
                </Button>
                <Button variant="secondary" onPress={() => nav.push({ name: "category", category: "sounds" })}>
                  <Text>{"♪ Hear the sounds"}</Text>
                </Button>
              </View>
            </Rise>
            <Rise delay={320}>
              <View class="flex-row flex-wrap gap-x-10 gap-y-4 pt-2">
                <Stat value={`${totalCount()}`} label="Components" />
                <Stat value="49" label="Synthesized sounds" />
                <Stat value="8" label="Platforms" />
                <Stat value={`${portedCount()}`} label="Ported & tested" />
              </View>
            </Rise>
          </View>

          {/* Marquee strip */}
          <View class="gap-3 border-y border-border py-3">
            <Marquee duration={26}>
              <Each of={["Button", "Tabs", "Switch", "Slider", "Charts", "Chat", "Casino", "Toasts", "Command palette", "Sounds"]} key={(name) => name}>
                {(name) => (
                  <View class="mr-2.5 rounded-full border border-border bg-card px-3.5 py-1.5">
                    <Text class="text-xs font-medium whitespace-nowrap text-muted-foreground">{name()}</Text>
                  </View>
                )}
              </Each>
            </Marquee>
          </View>

          {/* Live wall */}
          <View class="gap-4">
            <SectionHeading
              title="Live wall"
              sub="Every tile is the real component, running natively right here. Tap one to open it."
            />
            <Each of={wallPairs} key={(pair, i) => `wall-${i}`}>
              {(pair) => (
                <View class="flex-col gap-3 sm:flex-row">
                  <Each of={pair()} key={(slug) => slug}>
                    {(slug) => <WallCard slug={slug()} />}
                  </Each>
                </View>
              )}
            </Each>
          </View>

          {/* Platform band */}
          <View class="gap-3 rounded-3xl bg-primary p-6">
            <Text class="max-w-md text-xl font-medium tracking-tight text-primary-foreground">
              One codebase. Every platform.
            </Text>
            <Text class="max-w-lg text-sm leading-5 text-primary-foreground/70">
              The same compiled TSX runs on each system with its own views,
              text and input — macOS to terminal, phone to browser.
            </Text>
            <View class="flex-row flex-wrap gap-1.5 pt-1">
              <Each of={["macOS", "iOS", "Android", "Windows", "Linux", "Web", "TUI", "GPUI"]} key={(name) => name}>
                {(name) => (
                  <View class="rounded-full border border-primary-foreground/25 px-3 py-1">
                    <Text class="text-xs font-medium text-primary-foreground">{name()}</Text>
                  </View>
                )}
              </Each>
            </View>
          </View>

          {/* Search */}
          <View class="gap-3">
            <SectionHeading title="Find a component" sub="Search all 205 — press a result to open its live demo." />
            <Input
              value={query()}
              onChange={({ value }) => query.set(value)}
              placeholder="Search components"
              accessibilityLabel="Search components"
              class="h-12 rounded-full border border-border bg-card px-5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
            <If when={searching()}>
              <View class="gap-2">
                <Each of={results()} key={(entry) => entry.slug}>
                  {(entry) => <EntryRow entry={entry()} />}
                </Each>
                <If when={results().length === 0}>
                  <Text class="py-4 text-center text-sm text-muted-foreground">No matches.</Text>
                </If>
              </View>
            </If>
          </View>

          {/* Categories */}
          <If when={!searching()}>
            <View class="gap-3">
              <SectionHeading title="Browse the library" sub="Seven collections, one design system." />
              <Each of={catalog} key={(category) => category.slug}>
                {(category) => <CategoryCard category={category()} />}
              </Each>
            </View>
          </If>

          {/* Footer */}
          <View class="items-center gap-2 border-t border-border pt-6">
            <Text class="text-center text-xs text-muted-foreground">
              beUI for NSH — the be-ui library, native everywhere.
            </Text>
            <Text
              role="button"
              accessibilityLabel="View source on GitHub"
              onPress={() => void openUrl(REPO_URL)}
              class="cursor-pointer text-xs font-medium text-primary active:opacity-60"
            >
              {"Source on GitHub ↗"}
            </Text>
          </View>
        </View>
      </Scroll>
    </NavPage>
  );
}

function CategoryPage(props: { category: string }) {
  const found = catalog.find((category) => category.slug === props.category);
  if (!found) return <Home />;
  return (
    <NavPage title={found.name} header={<Header title={found.name} />}>
      <Scroll style={{ flex: 1 }} class="bg-background">
        <View class="mx-auto w-full max-w-3xl gap-4 px-5 pt-6 pb-[calc(env(safe-area-inset-bottom)+32px)]">
          <View class="flex-row items-center gap-3">
            <View class="size-11 shrink-0 items-center justify-center rounded-2xl bg-muted">
              <Text class="text-lg text-foreground">{CATEGORY_GLYPH[found.slug] ?? "◆"}</Text>
            </View>
            <View class="flex-1 gap-0.5">
              <Text class="text-2xl font-semibold tracking-tight text-foreground">{found.name}</Text>
              <Text class="text-sm text-muted-foreground">{`${found.components.length} components`}</Text>
            </View>
          </View>
          <Text class="text-sm leading-5 text-muted-foreground">{found.description}</Text>
          <View class="gap-2 pt-1">
            <Each of={found.components} key={(entry) => entry.slug}>
              {(entry) => <EntryRow entry={entry()} />}
            </Each>
          </View>
        </View>
      </Scroll>
    </NavPage>
  );
}

function ComponentPage(props: { slug: string }) {
  const entry = catalogEntry(props.slug);
  const Demo = DEMOS[props.slug];
  const title = entry?.name ?? props.slug;
  return (
    <NavPage title={title} header={<Header title={title} />}>
      <Scroll style={{ flex: 1 }} class="bg-background">
        <View class="mx-auto w-full max-w-3xl gap-4 px-5 pt-6 pb-[calc(env(safe-area-inset-bottom)+32px)]">
          <View class="flex-row items-center gap-2.5">
            <Text class="flex-1 text-2xl font-semibold tracking-tight text-foreground">{title}</Text>
            <View class="flex-row items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1">
              <View class="size-1.5 rounded-full bg-success" />
              <Text class="text-[11px] font-medium text-success">{"Ported"}</Text>
            </View>
          </View>
          <View class="rounded-3xl border border-border bg-card p-2">
            <View class="items-center gap-4 overflow-hidden rounded-2xl bg-background px-4 py-6">
              {Demo ? (
                <Demo />
              ) : (
                <View class="items-center gap-2">
                  <Text class="text-sm font-medium text-foreground">Port pending</Text>
                  <Text class="text-center text-xs text-muted-foreground">
                    This component is tracked in PORTING.md.
                  </Text>
                </View>
              )}
            </View>
          </View>
          {entry ? (
            <View class="gap-2">
              <Text class="text-sm leading-5 text-foreground">{entry.description}</Text>
              <View class="rounded-2xl border border-border bg-card p-3.5 gap-1.5">
                <Text class="font-mono text-xs text-muted-foreground">{`be-ui  ${entry.file}`}</Text>
                <Text class="font-mono text-xs text-muted-foreground">{`nsh    components/${props.slug}.tsx`}</Text>
              </View>
            </View>
          ) : null}
        </View>
      </Scroll>
    </NavPage>
  );
}

function App() {
  return (
    <ThemeSurface variant="circle">
    <NavStack state={nav} style={{ flex: 1 }}>
      {(route: Route) => {
        switch (route.name) {
          case "home":
            return <Home />;
          case "category":
            return <CategoryPage category={route.category} />;
          case "component":
            return <ComponentPage slug={route.slug} />;
        }
      }}
    </NavStack>
    </ThemeSurface>
  );
}

mount(App);
