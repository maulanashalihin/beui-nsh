import { Text, View } from "nsh";
import { TaskCheck } from "../../components/motion/task-check";

export function Demo() {
  return (
    <View class="w-full max-w-80 gap-2.5">
      <TaskCheck>Port the loader variants</TaskCheck>
      <TaskCheck defaultChecked>Wire the catalog</TaskCheck>
      <TaskCheck>Ship batch 2</TaskCheck>
    </View>
  );
}
