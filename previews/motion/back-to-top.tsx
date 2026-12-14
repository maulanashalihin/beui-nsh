import { Scroll, signal, Text, View, type ScrollRef } from "nsh";
import { BackToTop } from "../../components/motion/back-to-top";

export function Demo() {
  const scroller = signal<ScrollRef | undefined>(undefined);
  const offsetY = signal(0);
  const rows = Array.from({ length: 14 }, (_, i) => `Row ${i + 1}`);
  return (
    <View style={{ width: 280, height: 220 }} class="relative overflow-hidden rounded-2xl border border-border bg-background">
      <Scroll
        ref={scroller}
        style={{ flex: 1 }}
        onScroll={({ offset }) => offsetY.set(offset.y)}
      >
        <View class="gap-2 p-3">
          <Text class="text-sm font-medium text-foreground">Scroll down…</Text>
          <Each of={rows} key={(row) => row}>
            {(row) => <Text class="text-sm text-muted-foreground">{row()}</Text>}
          </Each>
        </View>
      </Scroll>
      <View class="absolute right-3 bottom-3">
        <BackToTop
          visible={offsetY() > 120}
          onPress={() => scroller()?.scrollTo({ y: 0 })}
        />
      </View>
    </View>
  );
}
