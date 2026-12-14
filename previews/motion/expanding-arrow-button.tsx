import { ExpandingArrowButton } from "../../components/motion/expanding-arrow-button";
import { Text } from "nsh";

export function Demo() {
  return (
    <ExpandingArrowButton>
      <Text class="text-sm font-medium text-primary-foreground">Get started</Text>
    </ExpandingArrowButton>
  );
}
