import { Text } from "nsh";
import { Button } from "../../components/motion/button";
import { ClickBurst } from "../../components/motion/click-burst";

export function Demo() {
  return (
    <ClickBurst>
      <Button>
        <Text>Burst me</Text>
      </Button>
    </ClickBurst>
  );
}
