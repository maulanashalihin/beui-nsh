import { Clipboard, Text, View } from "nsh";
import { TextView } from "nsh/base";
import { cn } from "../../lib/utils";

export type CodeBlockStatus = "idle" | "copying" | "copied" | "error";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  /** Line numbers from the web build are drawn by TextView's code block. */
  showLineNumbers?: boolean;
  copyable?: boolean;
  onCopy?: (code: string) => void;
  className?: string;
}

/**
 * be-ui's CodeBlock on NSH: header (filename, language, copy) over a
 * native TextView code block — syntax highlighting is the platform's, as
 * the web's Shiki is theirs. Line numbers come from the code block style.
 */
export function CodeBlock(props: CodeBlockProps) {
  const fenced = "```" + (props.language ?? "") + "\n" + props.code + "\n```";
  return (
    <View class={cn("w-full overflow-hidden rounded-2xl border border-border bg-card", props.className)}>
      <View class="flex-row items-center justify-between border-b border-border px-3.5 py-2">
        <View class="flex-row items-center gap-2">
          <Text class="font-mono text-xs text-muted-foreground">{props.filename ?? props.language ?? "code"}</Text>
        </View>
        <If when={props.copyable !== false}>
          <Text
            role="button"
            accessibilityLabel="Copy code"
            onPress={() => {
              void Clipboard.writeText(props.code).then(() => props.onCopy?.(props.code));
            }}
            class="cursor-pointer rounded-full px-2 py-1 text-xs font-medium text-muted-foreground active:bg-muted active:text-foreground"
          >
            {"Copy"}
          </Text>
        </If>
      </View>
      <View class="p-3">
        <TextView markdown={fenced} selectable />
      </View>
    </View>
  );
}
