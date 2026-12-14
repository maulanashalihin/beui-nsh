import { View } from "nsh";
import { AgentActivity } from "../../components/agents/agent-activity";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <AgentActivity
        title="Working…"
        steps={[
          { id: "1", label: "Read the brief", status: "done" },
          { id: "2", label: "Porting components", detail: "batch 3 of 7", status: "running" },
          { id: "3", label: "Running tests", status: "pending" },
        ]}
      />
    </View>
  );
}
