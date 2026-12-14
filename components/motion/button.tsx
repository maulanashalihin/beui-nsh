import { createAnimatedValue, createMotion, openUrl, reduceMotion, Text, View, type JSX } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { SPRING_PRESS, SPRING_SWAP } from "../../lib/ease";
import { cn } from "../../lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps {
  /** Visual style: filled, card, ghost or outline. Default: "primary" */
  variant?: ButtonVariant;
  /** Height and padding; "icon" is a square icon-only button. Default: "md" */
  size?: ButtonSize;
  /** Scale while pressed. Default: 0.97 */
  pressScale?: number;
  /** No presses and no press feedback. Default: false */
  disabled?: boolean;
  /** Busy: presses still count, screen readers announce it. Default: false */
  busy?: boolean;
  onPress?: () => void;
  /** What screen readers say when the content is not enough (an icon). */
  accessibilityLabel?: string;
  /** Classes merged onto the root (later classes win, as in Tailwind). */
  className?: string;
  children?: JSX.Element;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "border border-border bg-card text-foreground hover:border-border-strong",
  ghost: "text-muted-foreground hover:text-foreground hover:bg-muted",
  outline: "border border-border bg-transparent text-foreground hover:bg-muted",
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: "h-8 gap-1.5 rounded-full px-3 text-xs",
  md: "h-10 gap-2 rounded-full px-5 text-sm",
  lg: "h-12 gap-2 rounded-full px-6 text-base",
  icon: "size-10 rounded-full",
};

/**
 * be-ui's Button on NSH's base Button: a pill with the brand sizes, press
 * feedback on SPRING_PRESS (web: framer-motion whileTap scale 0.97), and
 * busy state. Text colors inherit from the variant classes, as on the web.
 * Ripple and sound have no web-equivalent here yet (see PORTING.md).
 */
export function Button(props: ButtonProps) {
  const scale = createAnimatedValue(1);
  const press = () => {
    if (reduceMotion()) return;
    scale.spring(props.pressScale ?? 0.97, SPRING_PRESS);
  };
  const release = () => {
    if (reduceMotion()) return;
    scale.spring(1, SPRING_PRESS);
  };
  return (
    <BaseButton
      onPress={props.onPress}
      onPressDown={press}
      onPressUp={release}
      disabled={props.disabled}
      busy={props.busy}
      accessibilityLabel={props.accessibilityLabel}
      class={cn(
        "flex-row items-center justify-center font-medium select-none",
        "cursor-pointer focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        VARIANT_CLASS[props.variant ?? "primary"],
        SIZE_CLASS[props.size ?? "md"],
        props.className,
      )}
      style={{ transform: [{ scaleX: scale }, { scaleY: scale }] }}
    >
      {props.busy ? (
        <View class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent opacity-70" />
      ) : null}
      {props.children}
    </BaseButton>
  );
}

export interface ButtonLinkProps {
  /** Visual style. Default: "primary" */
  variant?: ButtonVariant;
  /** Height and padding. Default: "md" */
  size?: ButtonSize;
  /** Scale while pressed. Default: 0.97 */
  pressScale?: number;
  /** The URL this opens in the system browser. */
  href: string;
  accessibilityLabel?: string;
  className?: string;
  children?: JSX.Element;
}

/** A link styled as a button: opens `href` with the system's browser. */
export function ButtonLink(props: ButtonLinkProps) {
  return (
    <Button
      variant={props.variant}
      size={props.size}
      pressScale={props.pressScale}
      accessibilityLabel={props.accessibilityLabel}
      className={props.className}
      onPress={() => {
        void openUrl(props.href);
      }}
    >
      {props.children}
    </Button>
  );
}

export type StatefulButtonState = "idle" | "loading" | "success" | "error";

export interface StatefulButtonProps extends Omit<ButtonProps, "children"> {
  /** Which state to show. Loading also disables. Default: "idle" */
  state?: StatefulButtonState;
  /** Idle label. */
  label: string;
  /** Text while loading. Default: "Loading" */
  loadingText?: string;
  /** Text on success. Default: "Done" */
  successText?: string;
  /** Text on error. Default: "Try again" */
  errorText?: string;
}

function StateLabel(props: { text: string }) {
  const motion = createMotion({ enter: "fadeInUp", duration: 220, spring: SPRING_SWAP });
  return (
    <Text style={motion.style} class="font-medium">
      {props.text}
    </Text>
  );
}

/**
 * Button with loading / success / error states. On the web the label rolls
 * per-letter through SPRING_SWAP; native views have no per-letter layout, so
 * the label swaps with a fade-rise motion and an icon glyph (✓ / ×) stands
 * in for lucide's Check/X.
 */
export function StatefulButton(props: StatefulButtonProps) {
  const state = () => props.state ?? "idle";
  const text = () =>
    state() === "loading"
      ? (props.loadingText ?? "Loading")
      : state() === "success"
        ? (props.successText ?? "Done")
        : state() === "error"
          ? (props.errorText ?? "Try again")
          : props.label;
  return (
    <Button
      variant={props.variant}
      size={props.size}
      pressScale={props.pressScale}
      className={props.className}
      accessibilityLabel={props.accessibilityLabel}
      disabled={props.disabled || state() === "loading"}
      busy={state() === "loading"}
      onPress={props.onPress}
    >
      <If when={state() === "loading"}>
        <View class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      </If>
      <If when={state() === "success"}>
        <Text class="font-semibold">{"✓"}</Text>
      </If>
      <If when={state() === "error"}>
        <Text class="font-semibold">{"×"}</Text>
      </If>
      <If when={state() === "idle"}>
        <StateLabel text={text()} />
      </If>
      <If when={state() === "loading"}>
        <StateLabel text={text()} />
      </If>
      <If when={state() === "success"}>
        <StateLabel text={text()} />
      </If>
      <If when={state() === "error"}>
        <StateLabel text={text()} />
      </If>
    </Button>
  );
}
