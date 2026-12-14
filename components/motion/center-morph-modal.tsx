import { createMotion, Text, View, type JSX } from "nsh";
import { Dialog } from "nsh/base";
import { Button } from "./button";
import { SPRING_MORPH } from "../../lib/ease";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface CenterMorphModalProps {
  /** Trigger button label. Default: "Open" */
  label?: string;
  title: string;
  description?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: JSX.Element;
  footer?: JSX.Element;
  className?: string;
}

/**
 * be-ui's CenterMorphModal on NSH's base Dialog: a centered card that
 * springs in from deep scale on SPRING_MORPH (web: trigger morphed to
 * center; native: the panel springs from small, same weight).
 */
export function CenterMorphModal(props: CenterMorphModalProps) {
  const state = controlled(() => props.open, props.defaultOpen ?? false, props.onOpenChange);
  const motion = createMotion({
    enter: {
      duration: 460,
      spring: SPRING_MORPH,
      keyframes: { opacity: [0, 1], scale: [0.6, 1] },
    },
  });
  return (
    <View>
      <Button variant="secondary" onPress={() => state.set(true)}>
        <Text>{props.label ?? "Open"}</Text>
      </Button>
      <Dialog
        open={state.get()}
        animation="fade"
        onOpenChange={({ open }) => {
          if (!open) state.set(false);
        }}
        backdropClass="bg-black/40"
        class="m-auto w-80 rounded-2xl bg-background p-5"
        accessibilityLabel={props.title}
      >
        <View style={motion.style} class={cn("gap-3", props.className)}>
          <View class="gap-1">
            <Text class="text-base font-medium text-foreground">{props.title}</Text>
            {props.description ? (
              <Text class="text-sm text-muted-foreground">{props.description}</Text>
            ) : null}
          </View>
          {props.children}
          {props.footer ? <View class="flex-row items-center gap-2">{props.footer}</View> : null}
        </View>
      </Dialog>
    </View>
  );
}

