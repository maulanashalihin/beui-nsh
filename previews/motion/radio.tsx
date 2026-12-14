import { signal, Text } from "nsh";
import { RadioGroupField } from "../../components/motion/radio";

export function Demo() {
  const plan = signal("pro");
  return (
    <>
      <RadioGroupField
        value={plan()}
        onValueChange={(v) => plan.set(v)}
        accessibilityLabel="Plan"
        options={[
          { value: "basic", label: "Basic", description: "For side projects." },
          { value: "pro", label: "Pro", description: "For shipping products." },
          { value: "team", label: "Team", description: "For studios.", disabled: false },
        ]}
      />
      <Text class="text-xs text-muted-foreground">{`Plan: ${plan()}`}</Text>
    </>
  );
}
