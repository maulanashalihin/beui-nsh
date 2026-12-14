import { LayoutAnimation, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface CitationItem {
  id: string;
  title: string;
  domain?: string;
  url?: string;
}

export interface CitationsProps {
  citations: CitationItem[];
  title?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/**
 * be-ui's Citations on NSH: numbered source rows behind a folding header;
 * the stack variant overlaps index discs. Rows open their URL when given.
 */
export function Citations(props: CitationsProps) {
  const state = controlled(() => props.open, props.defaultOpen ?? false, props.onOpenChange);
  const toggle = () => {
    LayoutAnimation.easeInEaseOut();
    state.set(!state.get());
  };
  return (
    <View class={cn("w-full gap-1.5", props.className)}>
      <View
        role="button"
        accessibilityLabel={props.title ?? "Sources"}
        onPress={toggle}
        class="flex-row cursor-pointer items-center gap-2"
      >
        <Text class="text-xs font-medium text-muted-foreground">
          {props.title ?? `${props.citations.length} sources`}
        </Text>
        <Text class={cn("text-xs text-muted-foreground transition-transform", state.get() ? "rotate-90" : undefined)}>
          {"›"}
        </Text>
      </View>
      <If when={state.get()}>
        <View class="gap-1">
          <Each of={props.citations} key={(citation) => citation.id}>
            {(citation, index) => {
              const item = citation();
              return (
                <View class="flex-row items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2">
                  <View class="size-5 items-center justify-center rounded-full bg-muted">
                    <Text class="text-[10px] font-semibold text-muted-foreground">{`${index() + 1}`}</Text>
                  </View>
                  <View class="flex-1 gap-0.5">
                    <Text class="text-sm text-foreground">{item.title}</Text>
                    {item.domain ? <Text class="text-xs text-muted-foreground">{item.domain}</Text> : null}
                  </View>
                </View>
              );
            }}
          </Each>
        </View>
      </If>
    </View>
  );
}

export function CitationStack(props: { citations: CitationItem[]; className?: string }) {
  return (
    <View class={cn("flex-row items-center", props.className)}>
      <Each of={props.citations} key={(citation) => citation.id}>
        {(citation, index) => (
          <View
            accessibilityLabel={citation().title}
            class={cn(
              "size-6 items-center justify-center rounded-full border-2 border-background bg-muted",
              index() > 0 ? "-ml-2" : undefined,
            )}
          >
            <Text class="text-[9px] font-semibold text-muted-foreground">{`${index() + 1}`}</Text>
          </View>
        )}
      </Each>
    </View>
  );
}

export function Citation(props: { index: number; className?: string }) {
  return (
    <Text class={cn("font-medium text-accent", props.className)}>{`[${props.index}]`}</Text>
  );
}
