import { Clipboard, createMotion, signal, Text } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { SPRING_SWAP } from "../../lib/ease";
import { cn } from "../../lib/utils";

export interface CopyButtonProps {
  /** Text written to the clipboard on press. */
  value: string;
  /** Called after the value was handed to the clipboard. */
  onCopy?: (value: string) => void;
  /** Milliseconds the "Copied" state shows. Default: 1600 */
  timeout?: number;
  /** Show Copy/Copied words beside the glyph. Default: true */
  showLabel?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

function SwapLabel(props: { text: string }) {
  const motion = createMotion({ enter: "fadeInUp", duration: 200, spring: SPRING_SWAP });
  return (
    <Text style={motion.style} class="text-sm font-medium">
      {props.text}
    </Text>
  );
}

/**
 * be-ui's CopyButton on NSH: writes with the platform `Clipboard`, swaps
 * Copy → Copied for `timeout` ms (the web's AnimatePresence swap becomes a
 * fade-rise per label, with a ✓ for lucide's Check).
 */
export function CopyButton(props: CopyButtonProps) {
  const copied = signal(false);
  let timer: number | undefined;
  const found = () => copied();
  return (
    <BaseButton
      accessibilityLabel={props.accessibilityLabel ?? (found() ? "Copied" : "Copy")}
      disabled={props.disabled}
      onPress={() => {
        void Clipboard.writeText(props.value).then(() => {
          props.onCopy?.(props.value);
          copied.set(true);
          if (timer !== undefined) clearTimeout(timer);
          timer = setTimeout(() => copied.set(false), props.timeout ?? 1600);
        });
      }}
      class={cn(
        "h-9 flex-row cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-foreground",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
    >
      <Text class="text-sm" classList={{ "text-success": found(), "text-muted-foreground": !found() }}>
        {found() ? "✓" : "⧉"}
      </Text>
      <If when={props.showLabel !== false}>
        <If when={found()}>
          <SwapLabel text="Copied" />
        </If>
        <If when={!found()}>
          <SwapLabel text="Copy" />
        </If>
      </If>
    </BaseButton>
  );
}
