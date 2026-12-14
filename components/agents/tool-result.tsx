import { LayoutAnimation, Text, View, type JSX } from "nsh";
import { StatusIcon } from "../motion/status-icon";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export type ToolResultStatus = "running" | "success" | "error";
export type ToolResultKind = "tool" | "search" | "code" | "file";

export interface ToolResultProps {
  /** Tool name, e.g. "web_search". */
  tool: string;
  title?: string;
  /** Output content (mono text or views). */
  children?: JSX.Element;
  status?: ToolResultStatus;
  kind?: ToolResultKind;
  /** Trailing meta text, e.g. "1.2s · 4 results". */
  meta?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const KIND_GLYPH: Record<ToolResultKind, string> = {
  tool: "⚙",
  search: "⌕",
  code: "</>",
  file: "📄",
};

/**
 * be-ui's ToolResult on NSH: a folding result card — tool chip, status
 * glyph (spinner while running), meta, and mono output that unfolds.
 */
export function ToolResult(props: ToolResultProps) {
  const state = controlled(() => props.open, props.defaultOpen ?? false, props.onOpenChange);
  const status = () => props.status ?? "success";
  const toggle = () => {
    LayoutAnimation.easeInEaseOut();
    state.set(!state.get());
  };
  return (
    <View class={cn("w-full overflow-hidden rounded-2xl border border-border bg-card", props.className)}>
      <View
        role="button"
        accessibilityLabel={`${props.tool} result`}
        onPress={toggle}
        class="flex-row cursor-pointer items-center gap-2.5 px-3.5 py-2.5"
      >
        <Text class="text-xs text-muted-foreground">{KIND_GLYPH[props.kind ?? "tool"]}</Text>
        <Text class="font-mono text-sm font-medium text-foreground">{props.tool}</Text>
        <Text class="flex-1 text-sm text-muted-foreground line-clamp-1">
          {props.title ?? ""}
        </Text>
        {props.meta ? <Text class="text-xs text-muted-foreground">{props.meta}</Text> : null}
        <StatusIcon
          status={status() === "running" ? "syncing" : status() === "error" ? "error" : "success"}
          decorative
          size="sm"
        />
        <Text
          class={cn("text-xs text-muted-foreground transition-transform", state.get() ? "rotate-90" : undefined)}
        >
          {"›"}
        </Text>
      </View>
      <If when={state.get()}>
        <View class="border-t border-border px-3.5 py-3">{props.children}</View>
      </If>
    </View>
  );
}
