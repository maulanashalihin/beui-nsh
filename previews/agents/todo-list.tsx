import { View } from "nsh";
import { TodoList } from "../../components/agents/todo-list";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <TodoList
        items={[
          { id: "1", title: "Read the spec", status: "completed" },
          { id: "2", title: "Port the components", status: "in-progress", progress: 60 },
          { id: "3", title: "Test on device", status: "pending" },
          { id: "4", title: "Old shortcut", status: "cancelled" },
        ]}
      />
    </View>
  );
}
