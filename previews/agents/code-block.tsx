import { View } from "nsh";
import { CodeBlock } from "../../components/agents/code-block";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <CodeBlock
        filename="App.tsx"
        language="tsx"
        code={"import { mount, signal, Text, View } from \"nsh\";\n\nmount(App);"}
      />
    </View>
  );
}
