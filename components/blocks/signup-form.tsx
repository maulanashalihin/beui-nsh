import { signal, Text, View } from "nsh";
import { Input } from "../motion/input";
import { PasswordReveal } from "../motion/password-reveal";
import { StatefulButton } from "../motion/button";
import { cn } from "../../lib/utils";

export interface SignupFormProps {
  /** Called with the validated values on submit. */
  onSubmit?: (values: { name: string; email: string; password: string }) => void;
  className?: string;
}

/**
 * be-ui's SignupForm block composed from the ported primitives: name,
 * email and password fields with inline errors, submitting through the
 * stateful button (loading → check). Validation mirrors the web form:
 * name present, email contains "@", password 8+.
 */
export function SignupForm(props: SignupFormProps) {
  const name = signal("");
  const email = signal("");
  const password = signal("");
  const status = signal<"idle" | "loading" | "success" | "error">("idle");
  const tried = signal(false);

  const nameError = () => (tried() && name().trim().length === 0 ? "Your name" : undefined);
  const emailError = () =>
    tried() && !email().includes("@") ? "Enter a valid email" : undefined;
  const passwordError = () =>
    tried() && password().length < 8 ? "8+ characters" : undefined;

  const submit = () => {
    tried.set(true);
    if (nameError() || emailError() || passwordError()) {
      status.set("error");
      setTimeout(() => status.set("idle"), 1200);
      return;
    }
    status.set("loading");
    setTimeout(() => {
      props.onSubmit?.({ name: name(), email: email(), password: password() });
      status.set("success");
      setTimeout(() => status.set("idle"), 1800);
    }, 900);
  };

  return (
    <View class={cn("w-full max-w-80 gap-3", props.className)}>
      <View class="gap-1">
        <Text class="text-base font-medium text-foreground">Create your account</Text>
        <Text class="text-sm text-muted-foreground">Free while in beta.</Text>
      </View>
      <Input label="Name" value={name()} onChange={(v) => name.set(v)} placeholder="Ada Lovelace" error={nameError()} />
      <Input
        label="Email"
        value={email()}
        onChange={(v) => email.set(v)}
        placeholder="you@example.com"
        keyboardType="email-address"
        error={emailError()}
      />
      <PasswordReveal
        label="Password"
        value={password()}
        onValueChange={(v) => password.set(v)}
        error={passwordError()}
      />
      <StatefulButton label="Create account" state={status()} onPress={submit} className="w-full" />
      <Text class="text-center text-xs text-muted-foreground">
        By continuing you agree to the terms.
      </Text>
    </View>
  );
}
