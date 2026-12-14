import { Text, View } from "nsh";
import { ParallaxView, RevealOnScroll, ScrollAnimation } from "../../components/motion/scroll-animation";

export function Demo() {
  return (
    <View style={{ height: 260 }} class="w-full max-w-96 overflow-hidden rounded-2xl border border-border">
      <ScrollAnimation>
        <ParallaxView factor={0.35}>
          <Text class="text-xl font-semibold text-foreground">Parallax header</Text>
          <Text class="text-sm text-muted-foreground">This layer drifts slower than the scroll.</Text>
        </ParallaxView>
        <RevealOnScroll at={120}>
          <View class="rounded-2xl bg-muted p-4">
            <Text class="text-sm text-foreground">Revealed as it arrives.</Text>
          </View>
        </RevealOnScroll>
        <RevealOnScroll at={320}>
          <View class="rounded-2xl bg-muted p-4">
            <Text class="text-sm text-foreground">And another, lower down.</Text>
          </View>
        </RevealOnScroll>
        <ParallaxView factor={-0.2}>
          <Text class="text-sm text-muted-foreground">Trailing layer, moving against you.</Text>
        </ParallaxView>
        <View style={{ height: 120 }} />
      </ScrollAnimation>
    </View>
  );
}
