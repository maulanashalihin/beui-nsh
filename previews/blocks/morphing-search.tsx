import { signal, Text, View } from "nsh";
import { MorphingSearch } from "../../components/blocks/morphing-search";

export function Demo() {
  const picked = signal("");
  return (
    <View class="w-full max-w-80 items-start gap-2">
      <MorphingSearch
        results={["Button", "Switch", "Tabs", "Slider"]}
        onResultPress={(r) => picked.set(r)}
      />
      <If when={picked().length > 0}>
        <Text class="text-xs text-muted-foreground">{`Picked: ${picked()}`}</Text>
      </If>
    </View>
  );
}
