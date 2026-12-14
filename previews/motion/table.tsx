import { View } from "nsh";
import { Table } from "../../components/motion/table";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <Table
        caption="Team"
        columns={[
          { key: "name", label: "Name" },
          { key: "role", label: "Role" },
          { key: "projects", label: "Projects", numeric: true },
        ]}
        rows={[
          { name: "Ada", role: "Compiler", projects: "7" },
          { name: "Grace", role: "Runtime", projects: "5" },
          { name: "Alan", role: "Theory", projects: "3" },
        ]}
      />
    </View>
  );
}
