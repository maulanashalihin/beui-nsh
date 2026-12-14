import { signal, Text, View } from "nsh";
import { SignupForm } from "../../components/blocks/signup-form";

export function Demo() {
  const welcome = signal("");
  return (
    <View class="items-center gap-2">
      <SignupForm onSubmit={(v) => welcome.set(v.name)} />
      <If when={welcome().length > 0}>
        <Text class="text-xs text-success">{`Welcome, ${welcome()}`}</Text>
      </If>
    </View>
  );
}
