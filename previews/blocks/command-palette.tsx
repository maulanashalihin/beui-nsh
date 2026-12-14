import { signal, Text, View } from "nsh";
import { CommandPalette } from "../../components/blocks/command-palette";

export function Demo() {
  const last = signal("nothing picked yet");
  return (
    <View class="items-center gap-2">
      <CommandPalette
        onSelect={(id) => last.set(id)}
        items={[
          { id: "new", label: "New file", group: "File", shortcut: "mod+n" },
          { id: "open", label: "Open…", group: "File", shortcut: "mod+o" },
          { id: "settings", label: "Settings", group: "App", shortcut: "mod+," },
          { id: "theme", label: "Toggle theme", group: "App" },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{`Picked: ${last()}`}</Text>
    </View>
  );
}
