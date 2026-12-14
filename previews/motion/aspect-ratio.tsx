import { Text, View } from "nsh";
import { AspectRatio } from "../../components/motion/aspect-ratio";

export function Demo() {
  return (
    <View class="w-full max-w-80">
      <AspectRatio className="rounded-2xl bg-primary">
        <View class="flex-1 items-center justify-center">
          <Text class="font-mono text-sm text-primary-foreground">16 : 9</Text>
        </View>
      </AspectRatio>
    </View>
  );
}
