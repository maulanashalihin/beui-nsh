import { signal, Text, View } from "nsh";
import { DeleteButton } from "../../components/motion/delete-button";

export function Demo() {
  const deleted = signal(false);
  return (
    <View class="items-center gap-2">
      <DeleteButton onDelete={() => deleted.set(true)} />
      <If when={deleted()}>
        <Text class="text-xs text-muted-foreground">Deleted (demo) — press again to redo.</Text>
      </If>
    </View>
  );
}
