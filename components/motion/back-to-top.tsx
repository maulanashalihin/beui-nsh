import { createMotion, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { SPRING_PANEL } from "../../lib/ease";
import { cn } from "../../lib/utils";

export interface BackToTopProps {
  /** Show the button (feed it from your Scroll's onScroll offset). */
  visible: boolean;
  /** Scroll to the top; wire a ScrollRef's scrollTo({ y: 0 }). */
  onPress: () => void;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's BackToTop on NSH. The web version tracks a scroll target itself;
 * native scroll offsets come from your Scroll's onScroll, so this takes
 * `visible` + `onPress` — the demo wires a ScrollRef through both.
 */
export function BackToTop(props: BackToTopProps) {
  const motion = createMotion({ enter: "popIn", spring: SPRING_PANEL });
  return (
    <If when={props.visible}>
      <BaseButton
        accessibilityLabel={props.accessibilityLabel ?? "Back to top"}
        onPress={props.onPress}
        style={motion.style}
        class={cn(
          "size-11 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md",
          "hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring",
          props.className,
        )}
      >
        <Text class="text-base font-semibold text-primary-foreground">{"↑"}</Text>
      </BaseButton>
    </If>
  );
}
