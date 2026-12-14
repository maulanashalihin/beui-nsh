import { View } from "nsh";
import { AnimatedBadge, AnimatedBadgeLabel } from "../../components/motion/animated-badge";

export function Demo() {
  return (
    <View class="flex-row flex-wrap items-center justify-center gap-2">
      <AnimatedBadge>
        <AnimatedBadgeLabel text="3" />
      </AnimatedBadge>
      <AnimatedBadge variant="destructive" dot>
        <AnimatedBadgeLabel text="Live" />
      </AnimatedBadge>
      <AnimatedBadge variant="success">
        <AnimatedBadgeLabel text="Pro" />
      </AnimatedBadge>
      <AnimatedBadge variant="accent">
        <AnimatedBadgeLabel text="New" />
      </AnimatedBadge>
    </View>
  );
}
