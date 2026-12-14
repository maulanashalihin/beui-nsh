import { signal, Text, View, type JSX } from "nsh";
import { Button } from "../motion/button";
import { cn } from "../../lib/utils";

export type ApprovalCardDecision = "pending" | "approved" | "denied";

export interface ApprovalCardProps {
  title: string;
  description?: string;
  /** Extra detail (a diff, a preview) behind the fold. */
  children?: JSX.Element;
  approveLabel?: string;
  denyLabel?: string;
  onApprove?: () => void;
  onDeny?: () => void;
  className?: string;
}

/**
 * be-ui's ApprovalCard on NSH: a human-in-the-loop decision card — title,
 * detail behind a fold, Approve/Deny resolving to a settled chip.
 */
export function ApprovalCard(props: ApprovalCardProps) {
  const decision = signal<ApprovalCardDecision>("pending");
  const showDetail = signal(false);
  const decide = (next: Exclude<ApprovalCardDecision, "pending">) => {
    decision.set(next);
    if (next === "approved") props.onApprove?.();
    else props.onDeny?.();
  };
  return (
    <View class={cn("w-full gap-3 rounded-2xl border border-border bg-card p-4", props.className)}>
      <View class="flex-row items-start justify-between gap-2">
        <View class="flex-1 gap-0.5">
          <Text class="text-sm font-medium text-foreground">{props.title}</Text>
          {props.description ? <Text class="text-sm text-muted-foreground">{props.description}</Text> : null}
        </View>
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
      <If when={showDetail() && props.children !== undefined}>
        <View class="rounded-xl bg-muted p-3">{props.children}</View>
      </If>
      <If when={decision() === "pending"}>
        <View class="flex-row items-center gap-2">
          <Button size="sm" onPress={() => decide("approved")}>
            <Text>{props.approveLabel ?? "Approve"}</Text>
          </Button>
          <Button size="sm" variant="outline" onPress={() => decide("denied")}>
            <Text>{props.denyLabel ?? "Deny"}</Text>
          </Button>
          <If when={props.children !== undefined}>
            <Text
              role="button"
              accessibilityLabel={showDetail() ? "Hide detail" : "Show detail"}
              onPress={() => showDetail.set(!showDetail())}
              class="cursor-pointer px-2 text-xs font-medium text-muted-foreground active:text-foreground"
            >
              {showDetail() ? "Hide detail" : "Detail"}
            </Text>
          </If>
        </View>
      </If>
    </View>
  );
}
