import { signal, Text, View } from "nsh";
import { ContextMenu } from "../../components/motion/context-menu";

export function Demo() {
  const last = signal("nothing picked yet");
  return (
    <View class="items-center gap-2">
      <ContextMenu
        onSelect={(id) => last.set(id)}
        items={[
          { id: "share", label: "Share" },
          { id: "favorite", label: "Favorite", checked: true },
          { id: "delete", label: "Delete", destructive: true },
        ]}
        trigger={
          <View class="h-28 w-44 items-center justify-center rounded-2xl bg-primary">
            <Text class="text-sm font-medium text-primary-foreground">Right-click / long-press me</Text>
          </View>
        }
      />
      <Text class="text-xs text-muted-foreground">{`Picked: ${last()}`}</Text>
    </View>
  );
}
