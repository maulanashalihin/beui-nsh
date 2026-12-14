import { signal, Text } from "nsh";
import { Accordion } from "../../components/motion/accordion";

const body = (text: string) => <Text class="text-sm text-muted-foreground">{text}</Text>;

export function Demo() {
  const open = signal<string[]>(["shipping"]);
  return (
    <Accordion
      value={open()}
      onChange={(v) => open.set(v)}
      items={[
        { value: "shipping", title: "Shipping", content: body("Free over $50, worldwide in 3–5 days.") },
        { value: "returns", title: "Returns", content: body("30 days, no questions asked.") },
        { value: "warranty", title: "Warranty", content: body("Two years on every component.") },
      ]}
    />
  );
}
