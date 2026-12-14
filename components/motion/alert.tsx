import { Text, View, type JSX } from "nsh";
import { cn } from "../../lib/utils";

export type AlertVariant = "default" | "info" | "success" | "warning" | "destructive";

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  description?: string;
  /** Replace the default glyph icon. */
  icon?: JSX.Element;
  /** Shows a close button. */
  onClose?: () => void;
  className?: string;
  children?: JSX.Element;
}

const VARIANT: Record<AlertVariant, { box: string; chip: string; glyph: string }> = {
  default: { box: "border-border bg-card", chip: "bg-muted text-foreground", glyph: "i" },
  info: { box: "border-accent/40 bg-accent/10", chip: "bg-accent text-accent-foreground", glyph: "i" },
  success: { box: "border-success/40 bg-success/10", chip: "bg-success text-white", glyph: "✓" },
  warning: { box: "border-warning/40 bg-warning/10", chip: "bg-warning text-white", glyph: "!" },
  destructive: {
    box: "border-destructive/40 bg-destructive/10",
    chip: "bg-destructive text-white",
    glyph: "×",
  },
};

/**
 * be-ui's Alert on NSH: tinted box, glyph chip (lucide has no native font;
 * ✓ / ! / × / i stand in), title + description, optional close. The web's
 * useAlert portal context lands with the toast batch.
 */
export function Alert(props: AlertProps) {
  const style = VARIANT[props.variant ?? "default"];
  return (
    <View class={cn("flex-row items-start gap-3 rounded-2xl border px-4 py-3", style.box, props.className)}>
      <If when={props.icon !== undefined}>
        {props.icon}
      </If>
      <If when={props.icon === undefined}>
        <View class={cn("size-5 items-center justify-center rounded-full", style.chip)}>
          <Text class="text-[11px] font-semibold">{style.glyph}</Text>
        </View>
      </If>
      <View class="flex-1 gap-0.5">
        <If when={props.title !== undefined}>
          <Text class="text-sm font-medium text-foreground">{props.title ?? ""}</Text>
        </If>
        <If when={props.description !== undefined}>
          <Text class="text-sm text-muted-foreground">{props.description ?? ""}</Text>
        </If>
        {props.children}
      </View>
      <If when={props.onClose !== undefined}>
        <Text
          role="button"
          accessibilityLabel="Dismiss"
          onPress={() => props.onClose?.()}
          class="cursor-pointer text-base text-muted-foreground active:text-foreground"
        >
          {"×"}
        </Text>
      </If>
    </View>
  );
}
