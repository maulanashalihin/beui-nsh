import { mount, Scroll, signal, Text, View } from "nsh";
import { Input, NavPage, NavStack } from "nsh/base";
import { catalog, catalogEntry, portedCount, totalCount, type CatalogEntry } from "./lib/catalog";
import { nav, type Route } from "./lib/nav";
import { DEMOS } from "./previews/index";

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
    </View>
  );
}

function EntryRow(props: { entry: CatalogEntry }) {
  return (
    <View
      onPress={() => nav.push({ name: "component", slug: props.entry.slug })}
      class="flex-row cursor-pointer items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 active:bg-muted"
    >
      <View class="flex-1 gap-0.5 pr-3">
        <Text class="text-sm font-medium text-card-foreground">{props.entry.name}</Text>
        <Text class="text-xs text-muted-foreground line-clamp-1">
          {props.entry.description}
        </Text>
      </View>
      <View
        class={`rounded-full px-2 py-0.5 ${props.entry.ported ? "bg-primary" : "bg-muted"}`}
      >
        <Text
          class={`text-[11px] font-medium ${props.entry.ported ? "text-primary-foreground" : "text-muted-foreground"}`}
        >
          {props.entry.ported ? "Ported" : "Pending"}
        </Text>
      </View>
      <Text class="pl-2 text-base text-muted-foreground">{"›"}</Text>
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
  return (
    <NavPage title="beUI for NSH" header={<Header title="beUI for NSH" />}>
      <Scroll style={{ flex: 1 }} class="bg-background">
        <View class="gap-2 px-4 pt-4 pb-[calc(env(safe-area-inset-bottom)+24px)]">
          <Text class="text-3xl font-semibold tracking-tight text-foreground">
            beUI, natively.
          </Text>
          <Text class="text-sm text-muted-foreground">
            The be-ui motion library, rewritten for Native Shell: one TSX
            codebase, native on every platform.{" "}
            {`${portedCount()} of ${totalCount()} components ported so far.`}
          </Text>
          <Input
            value={query()}
            onChange={({ value }) => query.set(value)}
            placeholder="Search components"
            class="mt-2 h-10 rounded-full border border-border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground"
          />
          <View class="mt-2 gap-2">
            <Each of={query().trim().length > 0 ? results() : []} key={(entry) => entry.slug}>
              {(entry) => <EntryRow entry={entry()} />}
            </Each>
            <Each of={query().trim().length === 0 ? catalog : []} key={(category) => category.slug}>
                {(category) => {
                  const c = category();
                  return (
                    <View
                      onPress={() => nav.push({ name: "category", category: c.slug })}
                      class="flex-row cursor-pointer items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 active:bg-muted"
                    >
                      <View class="flex-1 gap-0.5 pr-3">
                        <Text class="text-sm font-medium text-card-foreground">
                          {c.name}
                        </Text>
                        <Text class="text-xs text-muted-foreground line-clamp-1">
                          {c.description}
                        </Text>
                      </View>
                      <Text class="text-xs text-muted-foreground">
                        {`${c.components.filter((e) => e.ported).length}/${c.components.length}`}
                      </Text>
                      <Text class="pl-2 text-base text-muted-foreground">{"›"}</Text>
                    </View>
                  );
                }}
              </Each>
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
        <View class="gap-2 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+24px)]">
          <Text class="text-sm text-muted-foreground">{found.description}</Text>
          <Each of={found.components} key={(entry) => entry.slug}>
            {(entry) => <EntryRow entry={entry()} />}
          </Each>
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
        <View class="gap-3 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+24px)]">
          <View class="rounded-3xl border border-border bg-card p-2">
            <View class="items-center gap-4 overflow-hidden rounded-2xl bg-background px-4 py-6">
              {Demo ? (
                <Demo />
              ) : (
                <View class="items-center gap-2">
                  <Text class="text-sm font-medium text-foreground">
                    Port pending
                  </Text>
                  <Text class="text-center text-xs text-muted-foreground">
                    This component is tracked in PORTING.md and lands in a
                    later batch.
                  </Text>
                </View>
              )}
            </View>
          </View>
          {entry ? (
            <View class="gap-2">
              <Text class="text-sm text-foreground">{entry.description}</Text>
              <Text class="font-mono text-xs text-muted-foreground">
                {`be-ui: ${entry.file}`}
              </Text>
              <Text class="font-mono text-xs text-muted-foreground">
                {`nsh: components/${props.slug}.tsx`}
              </Text>
            </View>
          ) : null}
        </View>
      </Scroll>
    </NavPage>
  );
}

function App() {
  return (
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
  );
}

mount(App);
