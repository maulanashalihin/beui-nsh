import { signal, Text, View } from "nsh";
import { OverflowActions } from "../../components/blocks/overflow-actions";

export function Demo() {
  const last = signal("");
  return (
    <View class="items-center gap-2">
      <OverflowActions
        onAction={(id) => last.set(id)}
        actions={[
          { id: "edit", label: "Edit" },
          { id: "publish", label: "Publish" },
        ]}
        overflow={[
          { id: "duplicate", label: "Duplicate" },
          { id: "archive", label: "Archive" },
          { id: "delete", label: "Delete", destructive: true },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{last() ? `Action: ${last()}` : "Try the ··· menu"}</Text>
    </View>
  );
}
