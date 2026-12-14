import { signal, Text, View } from "nsh";
import { FileTree } from "../../components/motion/file-tree";

export function Demo() {
  const selected = signal<string | null>(null);
  return (
    <View class="w-full max-w-80 gap-2">
      <FileTree
        defaultExpanded={["src"]}
        selected={selected()}
        onSelectedChange={(id) => selected.set(id)}
        items={[
          {
            id: "src",
            label: "src",
            children: [
              { id: "src/App.tsx", label: "App.tsx" },
              {
                id: "src/components",
                label: "components",
                children: [
                  { id: "src/components/button.tsx", label: "button.tsx" },
                  { id: "src/components/card.tsx", label: "card.tsx" },
                ],
              },
            ],
          },
          { id: "nsh.json", label: "nsh.json" },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{selected() ?? "Nothing selected"}</Text>
    </View>
  );
}
