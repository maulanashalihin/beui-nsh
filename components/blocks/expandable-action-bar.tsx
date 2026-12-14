import { createMotion, LayoutAnimation, signal, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { SPRING_LAYOUT } from "../../lib/ease";
import { cn } from "../../lib/utils";

export interface BarAction {
  id: string;
  glyph: string;
  label: string;
}

export interface ExpandableActionBarProps {
  actions: BarAction[];
  onAction?: (id: string) => void;
  className?: string;
}

function BarButton(props: { action: BarAction; index: number; onAction?: (id: string) => void }) {
  const motion = createMotion({
    enter: "popIn",
    spring: SPRING_LAYOUT,
    delay: Math.min(props.index, 6) * 45,
  });
  return (
    <BaseButton
      accessibilityLabel={props.action.label}
      onPress={() => props.onAction?.(props.action.id)}
      style={motion.style}
      class="size-11 cursor-pointer items-center justify-center rounded-full bg-card text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Text class="text-base">{props.action.glyph}</Text>
    </BaseButton>
  );
}

/**
 * be-ui's ExpandableActionBar block on NSH: a floating pill whose "+"
 * springs open into a staggered row of actions (createMotion popIn per
 * button with SPRING_LAYOUT, matching the web's cascade).
 */
export function ExpandableActionBar(props: ExpandableActionBarProps) {
  const expanded = signal(false);
  const toggle = (next: boolean) => {
    LayoutAnimation.configureNext({ duration: 300, update: { type: "spring", stiffness: 380, damping: 32 } });
    expanded.set(next);
  };
  return (
    <View
      class={cn(
        "flex-row items-center gap-1.5 rounded-full border border-border bg-background p-1.5 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)]",
        props.className,
      )}
    >
      <If when={expanded()}>
        <Each of={props.actions} key={(action) => action.id}>
          {(action, index) => <BarButton action={action()} index={index()} onAction={props.onAction} />}
        </Each>
      </If>
      <BaseButton
        accessibilityLabel={expanded() ? "Close actions" : "More actions"}
        onPress={() => toggle(!expanded())}
        class={cn(
          "size-11 cursor-pointer items-center justify-center rounded-full transition-colors",
          "focus-visible:ring-2 focus-visible:ring-ring",
          expanded() ? "bg-muted text-foreground" : "bg-primary text-primary-foreground hover:bg-primary/90",
        )}
      >
        <Text class="text-lg font-medium" classList={{ "rotate-45": expanded() }}>
          {"+"}
        </Text>
      </BaseButton>
    </View>
  );
}
