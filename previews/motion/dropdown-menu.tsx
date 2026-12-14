import { signal, Text, View } from "nsh";
import { DropdownMenu } from "../../components/motion/dropdown-menu";

export function Demo() {
  const last = signal("nothing picked yet");
  return (
    <View class="items-center gap-2">
      <DropdownMenu
        label="File"
        onSelect={(id) => last.set(id)}
        items={[
          { id: "new", label: "New", shortcut: "Cmd+N" },
          { id: "open", label: "Open…", shortcut: "Cmd+O" },
          { id: "sep-1", label: "", separator: true },
          { id: "sidebar", label: "Show sidebar", checked: true },
          { id: "sep-2", label: "", separator: true },
          { id: "delete", label: "Delete", destructive: true },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{`Picked: ${last()}`}</Text>
    </View>
  );
}
