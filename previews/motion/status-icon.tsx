import { Text, View } from "nsh";
import { StatusIcon, type StatusIconStatus } from "../../components/motion/status-icon";

const ROW: { status: StatusIconStatus; label: string }[] = [
  { status: "idle", label: "idle" },
  { status: "syncing", label: "syncing" },
  { status: "success", label: "success" },
  { status: "warning", label: "warning" },
  { status: "error", label: "error" },
];

export function Demo() {
  return (
    <View class="flex-row flex-wrap justify-center gap-3">
      <Each of={ROW} key={(row) => row.status}>
        {(row) => {
          const item = row();
          return (
            <View class="items-center gap-1">
              <StatusIcon status={item.status} decorative />
              <Text class="text-xs text-muted-foreground">{item.label}</Text>
            </View>
          );
        }}
      </Each>
    </View>
  );
}
