import { Text, View } from "nsh";
import { BeforeAfterSlider } from "../../components/motion/before-after-slider";

function Panel(props: { title: string; bg: string; dark?: boolean }) {
  return (
    <View style={{ backgroundColor: props.bg }} class="h-full w-full items-center justify-center">
      <Text class={`text-lg font-semibold ${props.dark ? "text-white" : "text-foreground"}`}>{props.title}</Text>
    </View>
  );
}

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <BeforeAfterSlider
        height={200}
        before={<Panel title="Older" bg="#f7f7f7" />}
        after={<Panel title="Newer" bg="#171717" dark />}
      />
    </View>
  );
}
