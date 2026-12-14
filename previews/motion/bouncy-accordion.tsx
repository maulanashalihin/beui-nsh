import { signal, Text } from "nsh";
import { BouncyAccordion } from "../../components/motion/bouncy-accordion";

export function Demo() {
  const open = signal<string[]>([]);
  return (
    <BouncyAccordion
      value={open()}
      onChange={(v) => open.set(v)}
      items={[
        {
          value: "spring",
          title: "Why the bounce?",
          content: (
            <Text class="text-sm text-muted-foreground">
              The panel overshoots its height, then settles — the web's bouncy
              accordion on an under-damped spring.
            </Text>
          ),
        },
        {
          value: "motion",
          title: "Reduced motion",
          content: (
            <Text class="text-sm text-muted-foreground">
              With reduced motion the panel opens without the spring.
            </Text>
          ),
        },
      ]}
    />
  );
}
