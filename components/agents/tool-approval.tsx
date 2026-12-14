import { signal, Text, View } from "nsh";
import { CodeBlock } from "./code-block";
import { Button } from "../motion/button";
import { cn } from "../../lib/utils";

export type ToolApprovalDecision = "pending" | "approved" | "denied";

export interface ToolApprovalProps {
  /** Tool being approved, e.g. "run_command". */
  tool: string;
  /** What it will run / change, shown as a summary line. */
  title?: string;
  code?: string;
  language?: string;
  onDecision?: (decision: Exclude<ToolApprovalDecision, "pending">) => void;
  className?: string;
}

/**
 * be-ui's ToolApproval on NSH: the permission card an agent raises before
 * acting — tool name, the code it will run, Approve/Deny resolving to a
 * settled state. Pairs with ToolResult for the outcome.
 */
export function ToolApproval(props: ToolApprovalProps) {
  const decision = signal<ToolApprovalDecision>("pending");
  const decide = (next: Exclude<ToolApprovalDecision, "pending">) => {
    decision.set(next);
    props.onDecision?.(next);
  };
  return (
    <View class={cn("w-full gap-3 rounded-2xl border border-border bg-card p-4", props.className)}>
      <View class="flex-row items-center gap-2">
        <Text class="text-sm text-muted-foreground">{"⚙"}</Text>
        <Text class="font-mono text-sm font-medium text-foreground">{props.tool}</Text>
        <If when={decision() !== "pending"}>
          <Text
            class={cn(
              "rounded-full px-2 py-0.5 text-[11px] font-medium",
              decision() === "approved" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive",
            )}
          >
            {decision() === "approved" ? "Approved" : "Denied"}
          </Text>
        </If>
      </View>
      {props.title ? <Text class="text-sm text-muted-foreground">{props.title}</Text> : null}
      {props.code ? <CodeBlock code={props.code} language={props.language ?? "bash"} copyable={false} /> : null}
      <If when={decision() === "pending"}>
        <View class="flex-row gap-2">
          <Button size="sm" onPress={() => decide("approved")}>
            <Text>Approve</Text>
          </Button>
          <Button size="sm" variant="outline" onPress={() => decide("denied")}>
            <Text>Deny</Text>
          </Button>
        </View>
      </If>
    </View>
  );
}
