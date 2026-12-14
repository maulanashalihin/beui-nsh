import { signal, View } from "nsh";
import { PasswordReveal } from "../../components/motion/password-reveal";

export function Demo() {
  const value = signal("");
  return (
    <View class="w-full max-w-80">
      <PasswordReveal label="Password" value={value()} onValueChange={(v) => value.set(v)} />
    </View>
  );
}
