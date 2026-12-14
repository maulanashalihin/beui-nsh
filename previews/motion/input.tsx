import { signal, Text, View } from "nsh";
import { Input } from "../../components/motion/input";

export function Demo() {
  const email = signal("");
  const password = signal("");
  return (
    <View class="w-full max-w-80 gap-4">
      <Input
        label="Email"
        value={email()}
        onChange={(v) => email.set(v)}
        placeholder="you@example.com"
        keyboardType="email-address"
        hint="We never share it."
      />
      <Input
        label="Password"
        value={password()}
        onChange={(v) => password.set(v)}
        placeholder="8+ characters"
        masked
        error={password().length > 0 && password().length < 8 ? "Too short" : undefined}
      />
      <Text class="text-xs text-muted-foreground">{`Email: ${email() || "—"}`}</Text>
    </View>
  );
}
