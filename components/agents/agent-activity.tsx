import { Text, View } from "nsh";
import { StatusIcon, type StatusIconStatus } from "../motion/status-icon";
import { cn } from "../../lib/utils";

export type AgentActivityStatus = "running" | "done" | "error" | "pending";

export interface AgentActivityStep {
  id: string;
  label: string;
  detail?: string;
  status: AgentActivityStatus;
}

export interface AgentActivityProps {
  steps: AgentActivityStep[];
  title?: string;
  className?: string;
}

const ICON: Record<AgentActivityStatus, StatusIconStatus> = {
  running: "syncing",
  done: "success",
  error: "error",
  pending: "idle",
};

/**
 * be-ui's AgentActivity on NSH: a vertical timeline of agent steps with
 * status glyphs on a connecting rail; the running step spins.
 */
export function AgentActivity(props: AgentActivityProps) {
  return (
    <View class={cn("w-full gap-1", props.className)}>
      {props.title ? (
        <Text class="pb-1 text-sm font-medium text-foreground">{props.title}</Text>
      ) : null}
      <Each of={props.steps} key={(step) => step.id}>
        {(step, index) => {
          const item = step();
          const last = index() === props.steps.length - 1;
          return (
            <View class="flex-row gap-2.5">
              <View class="items-center">
                <StatusIcon status={ICON[item.status]} decorative size="sm" />
                {!last ? <View class="w-px flex-1 bg-border" /> : null}
              </View>
              <View class={cn("flex-1 gap-0.5", last ? "pb-0" : "pb-3")}>
                <Text
                  class={cn(
                    "text-sm",
                    item.status === "pending" ? "text-muted-foreground" : "text-foreground",
                    item.status === "done" ? "text-muted-foreground" : undefined,
                  )}
                >
                  {item.label}
                </Text>
                {item.detail ? <Text class="text-xs text-muted-foreground">{item.detail}</Text> : null}
              </View>
            </View>
          );
        }}
      </Each>
    </View>
  );
}
