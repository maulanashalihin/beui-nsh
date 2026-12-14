import { LayoutAnimation, signal, Text, View } from "nsh";
import { Input as BaseInput } from "nsh/base";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface MorphingSearchProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  /** Result rows shown under the field while expanded. */
  results?: string[];
  onResultPress?: (result: string) => void;
  className?: string;
}

/**
 * be-ui's MorphingSearch block on NSH: a pill that springs open into a
 * search field with a close button; results list beneath while open.
 * Expansion rides a layout spring (the web morphs width per-frame).
 */
export function MorphingSearch(props: MorphingSearchProps) {
  const valueState = controlled(() => props.value, props.defaultValue ?? "", props.onChange);
  const openState = signal(false);
  const setOpen = (next: boolean) => {
    LayoutAnimation.configureNext({
      duration: 300,
      create: { type: "easeOut", property: "opacity" },
      update: { type: "spring", stiffness: 420, damping: 32, mass: 0.7 },
      delete: { type: "easeIn", property: "opacity" },
    });
    openState.set(next);
    if (!next) valueState.set("");
  };
  const expanded = () => openState();
  return (
    <View class={cn("w-full max-w-80 gap-2", props.className)}>
      <If when={!expanded()}>
        <View
          role="button"
          accessibilityLabel="Search"
          onPress={() => setOpen(true)}
          class="h-10 flex-row cursor-pointer items-center gap-2 self-start rounded-full border border-border bg-card px-4 hover:bg-muted"
        >
          <Text class="text-sm text-muted-foreground">{"⌕"}</Text>
          <Text class="text-sm text-muted-foreground">{props.placeholder ?? "Search…"}</Text>
        </View>
      </If>
      <If when={expanded()}>
        <View class="gap-2">
          <View class="flex-row items-center gap-2">
            <BaseInput
              autoFocus
              value={valueState.get()}
              onChange={({ value }) => valueState.set(value)}
              placeholder={props.placeholder ?? "Search…"}
              accessibilityLabel="Search"
              class="h-10 flex-1 rounded-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Text
              role="button"
              accessibilityLabel="Close search"
              onPress={() => setOpen(false)}
              class="size-9 cursor-pointer rounded-full border border-border bg-card text-center text-base text-foreground active:bg-muted"
            >
              {"×"}
            </Text>
          </View>
          <If when={(props.results ?? []).length > 0}>
            <View class="gap-0.5 rounded-2xl border border-border bg-card p-2">
              <Each of={props.results ?? []} key={(result) => result}>
                {(result) => (
                  <View
                    role="button"
                    onPress={() => props.onResultPress?.(result())}
                    class="h-9 cursor-pointer justify-center rounded-lg px-3 hover:bg-muted active:bg-muted"
                  >
                    <Text class="text-sm text-foreground">{result()}</Text>
                  </View>
                )}
              </Each>
            </View>
          </If>
        </View>
      </If>
    </View>
  );
}
