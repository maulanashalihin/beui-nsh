import { Text, View } from "nsh";
import { Marquee } from "../../components/motion/marquee";

const ITEMS = ["Motion", "Springs", "Native", "TSX", "8 platforms", "120 FPS"];

export function Demo() {
  return (
    <View class="w-full max-w-96 overflow-hidden rounded-2xl border border-border bg-card py-3">
      <Marquee duration={14} pauseOnHover>
        <Each of={ITEMS} key={(item) => item}>
          {(item) => (
            <View class="flex-row items-center gap-2 pr-6">
              <View class="size-2 rounded-full bg-accent" />
              <Text class="text-sm font-medium whitespace-nowrap text-foreground">{item()}</Text>
            </View>
          )}
        </Each>
      </Marquee>
    </View>
  );
}
