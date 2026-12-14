import { Text, View } from "nsh";
import { Citation, Citations, CitationStack } from "../../components/agents/citations";

const SOURCES = [
  { id: "docs", title: "Native Shell docs", domain: "nsh.dev" },
  { id: "repo", title: "be-ui on GitHub", domain: "github.com" },
  { id: "blog", title: "Porting notes", domain: "beui.dev" },
];

export function Demo() {
  return (
    <View class="w-full max-w-96 gap-3">
      <Text class="text-sm text-foreground">
        The port follows one codebase everywhere <Citation index={1} /> <Citation index={2} />.
      </Text>
      <CitationStack citations={SOURCES} />
      <Citations citations={SOURCES} defaultOpen={false} />
    </View>
  );
}
