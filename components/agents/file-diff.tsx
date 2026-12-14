import { LayoutAnimation, Text, View } from "nsh";
import { DiffView } from "nsh/base";
import { StatusIcon, type StatusIconStatus } from "../motion/status-icon";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface FileDiffProps {
  /** File path shown in the header. */
  file: string;
  /** Unified diff patch text. */
  patch: string;
  /** Header status chip. */
  status?: "added" | "modified" | "deleted" | "renamed";
  language?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const STATUS_ICON: Record<string, StatusIconStatus> = {
  added: "success",
  modified: "syncing",
  deleted: "error",
  renamed: "warning",
};

/**
 * be-ui's FileDiff on NSH: header with path + status over the platform
 * DiffView (word-level highlights, collapsed context, line selection
 * native) — folding whole-diff behind the header press.
 */
export function FileDiff(props: FileDiffProps) {
  const state = controlled(() => props.open, props.defaultOpen ?? true, props.onOpenChange);
  const toggle = () => {
    LayoutAnimation.easeInEaseOut();
    state.set(!state.get());
  };
  return (
    <View class={cn("w-full overflow-hidden rounded-2xl border border-border bg-card", props.className)}>
      <View
        role="button"
        accessibilityLabel={props.file}
        onPress={toggle}
        class="flex-row cursor-pointer items-center gap-2.5 px-3.5 py-2.5"
      >
        <StatusIcon status={STATUS_ICON[props.status ?? "modified"]} decorative size="sm" />
        <Text class="flex-1 font-mono text-sm text-foreground">{props.file}</Text>
        <Text class={cn("text-xs text-muted-foreground transition-transform", state.get() ? "rotate-90" : undefined)}>
          {"›"}
        </Text>
      </View>
      <If when={state.get()}>
        <DiffView patch={props.patch} language={props.language} lineNumbers background />
      </If>
    </View>
  );
}
