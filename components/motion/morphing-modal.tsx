import { createMotion, Text, View, type JSX } from "nsh";
import { Dialog } from "nsh/base";
import { Button } from "./button";
import { SPRING_MORPH } from "../../lib/ease";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface MorphingModalProps {
  /** Trigger button label. Default: "Open" */
  label?: string;
  title: string;
  description?: string;
  /** Controlled open state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: JSX.Element;
  /** Footer actions (rendered in a row). */
  footer?: JSX.Element;
  className?: string;
}

/**
 * be-ui's MorphingModal on NSH's base Dialog. The web morphs the trigger
 * button's rect into the panel on one spring; a native dialog presents in
 * its own layer, so the panel arrives with the same weighted spring
 * (SPRING_MORPH: scale + fade) — the travel is felt, the geometry is the
 * platform dialog's.
 */
export function MorphingModal(props: MorphingModalProps) {
  const state = controlled(() => props.open, props.defaultOpen ?? false, props.onOpenChange);
  const motion = createMotion({ enter: "popIn", spring: SPRING_MORPH, duration: 420 });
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

