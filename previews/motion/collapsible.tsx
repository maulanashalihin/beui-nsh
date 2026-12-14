import { signal, Text } from "nsh";
import { Collapsible } from "../../components/motion/collapsible";

export function Demo() {
  const open = signal(false);
  return (
    <Collapsible title="What's inside?" open={open()} onOpenChange={(v) => open.set(v)}>
      <Text class="text-sm text-muted-foreground">
        The source, the motion tokens, and nothing else. Copy it and own it.
      </Text>
    </Collapsible>
  );
}
