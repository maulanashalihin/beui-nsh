import { Text, View } from "nsh";
import { ApprovalCard } from "../../components/agents/approval-card";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <ApprovalCard title="Publish v2.4.1?" description="Releases to GitHub and the store.">
        <Text class="font-mono text-xs text-foreground">{"nsh publish . --build 12"}</Text>
      </ApprovalCard>
    </View>
  );
}
