import { signal, Text, View } from "nsh";
import { OtpInput } from "../../components/blocks/otp-input";

export function Demo() {
  const done = signal("");
  return (
    <View class="items-center gap-2">
      <OtpInput onComplete={(v) => done.set(v)} />
      <If when={done().length > 0}>
        <Text class="text-xs text-success">{`Complete: ${done()}`}</Text>
      </If>
    </View>
  );
}
