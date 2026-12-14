import { Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { Tooltip } from "../../components/motion/tooltip";

export function Demo() {
  return (
    <View class="items-center gap-2">
      <Tooltip content="Save the document">
        <Button>
          <Text>Save</Text>
        </Button>
      </Tooltip>
      <Text class="text-center text-xs text-muted-foreground">
        Hover or tab to it on desktop — tooltips are a pointer and keyboard
        affordance, and never block the press.
      </Text>
    </View>
  );
}
