import { View } from "nsh";
import { FileDiff } from "../../components/agents/file-diff";

const PATCH = [
  "--- a/components/motion/button.tsx",
  "+++ b/components/motion/button.tsx",
  "@@ -1,3 +1,3 @@",
  " import { Text } from \"nsh\";",
  "-export const label = \"Tap\";",
  "+export const label = \"Press\";",
  " export function Demo() {",
  "   return <Text>{label}</Text>;",
  " }",
].join("\n");

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <FileDiff file="components/motion/button.tsx" patch={PATCH} language="tsx" status="modified" />
    </View>
  );
}
