import { Text, View } from "nsh";
import { Toaster, toast } from "../../components/motion/animated-toast-stack";
import { Button } from "../../components/motion/button";

export function Demo() {
  return (
    <View class="items-center gap-2">
      <Toaster />
      <View class="flex-row gap-2">
        <Button size="sm" onPress={() => toast("Saved", "success")}>
          <Text>Success</Text>
        </Button>
        <Button size="sm" variant="secondary" onPress={() => toast("Link copied", "default")}>
          <Text>Default</Text>
        </Button>
        <Button size="sm" variant="outline" onPress={() => toast("Could not send", "error")}>
          <Text>Error</Text>
        </Button>
      </View>
      <Text class="text-xs text-muted-foreground">Toasts stack at the bottom — hover/touch to fan out, swipe to dismiss.</Text>
    </View>
  );
}
