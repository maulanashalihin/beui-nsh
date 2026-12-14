import { Text, View } from "nsh";
import { TiltCard } from "../../components/motion/tilt-card";

export function Demo() {
  return (
    <TiltCard className="h-44 w-72">
      <View class="h-full items-center justify-center gap-1 p-6">
        <Text class="text-base font-semibold text-foreground">Hover to tilt</Text>
        <Text class="text-center text-sm text-muted-foreground">The card leans toward your pointer on SPRING_MOUSE.</Text>
      </View>
    </TiltCard>
  );
}
