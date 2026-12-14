import { Text, View } from "nsh";
import { ToolResult } from "../../components/agents/tool-result";

export function Demo() {
  return (
    <View class="w-full max-w-96 gap-2">
      <ToolResult tool="web_search" title="Native Shell signals" meta="0.8s · 4 results" defaultOpen status="success">
        <Text class="font-mono text-xs text-foreground">{"signal(0) → Text follows on read"}</Text>
      </ToolResult>
      <ToolResult tool="run_command" title="nsh test" meta="running…" status="running">
        <Text class="font-mono text-xs text-muted-foreground">{"$ nsh test ."}</Text>
      </ToolResult>
    </View>
  );
}
