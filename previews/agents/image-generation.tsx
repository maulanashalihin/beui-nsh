import { signal, Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { ImageGeneration } from "../../components/agents/image-generation";

export function Demo() {
  const status = signal<"idle" | "generating" | "done">("generating");
  return (
    <View class="w-full max-w-80 items-center gap-3">
      <ImageGeneration
        status={status()}
        prompt="a calm workspace, morning light"
        resolution="1024 × 576"
        aspectRatio="16:9"
        showStatus
      >
        <Text class="text-sm text-muted-foreground">Generated image</Text>
      </ImageGeneration>
      <View class="flex-row gap-2">
        <Button size="sm" variant="secondary" onPress={() => status.set("generating")}>
          <Text>Generating</Text>
        </Button>
        <Button size="sm" onPress={() => status.set("done")}>
          <Text>Done</Text>
        </Button>
      </View>
    </View>
  );
}
