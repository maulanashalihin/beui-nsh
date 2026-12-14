import { View } from "nsh";
import { Loader } from "../../components/motion/loader";
import { Text } from "nsh";

function Row(props: { label: string; variant: "spinner" | "dots" | "bars" | "percent" | "ascii-braille" }) {
  return (
    <View class="flex-row items-center gap-3">
      <Loader variant={props.variant} />
      <Text class="text-sm text-muted-foreground">{props.label}</Text>
    </View>
  );
}

export function Demo() {
  return (
    <View class="gap-3">
      <Row label="spinner" variant="spinner" />
      <Row label="dots" variant="dots" />
      <Row label="bars" variant="bars" />
      <Row label="percent" variant="percent" />
      <Row label="ascii-braille" variant="ascii-braille" />
    </View>
  );
}
