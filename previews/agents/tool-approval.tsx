import { View } from "nsh";
import { ToolApproval } from "../../components/agents/tool-approval";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <ToolApproval
        tool="run_command"
        title="Run the tests before committing?"
        code="nsh check . && nsh test ."
        language="bash"
      />
    </View>
  );
}
