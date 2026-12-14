import { signal, Text, View } from "nsh";
import { Button } from "../../components/motion/button";
import { TextMorph } from "../../components/motion/text-morph";

const WORDS = ["Hello", "Shipping free", "New components weekly"];

export function Demo() {
  const index = signal(0);
  return (
    <View class="items-center gap-3">
      <TextMorph text={WORDS[index() % WORDS.length]} className="text-xl font-semibold tracking-tight" />
      <Button size="sm" variant="secondary" onPress={() => index.update((n) => n + 1)}>
        <Text>Morph</Text>
      </Button>
    </View>
  );
}
