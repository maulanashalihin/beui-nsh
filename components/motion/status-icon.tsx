import { Text, View } from "nsh";
import { cn } from "../../lib/utils";

export type StatusIconStatus = "idle" | "syncing" | "success" | "warning" | "error";
export type StatusIconSize = "sm" | "md" | "lg";

export interface StatusIconProps {
  status?: StatusIconStatus;
  size?: StatusIconSize;
  /** Hide from assistive technology (nearby text already says it). */
  decorative?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

const SIZE_CLASS: Record<StatusIconSize, string> = {
  sm: "size-4 text-[9px]",
  md: "size-5 text-[11px]",
  lg: "size-6 text-xs",
};

const CHIP: Record<StatusIconStatus, string> = {
  idle: "bg-muted text-muted-foreground",
  syncing: "bg-muted text-foreground",
  success: "bg-success text-white",
  warning: "bg-warning text-white",
  error: "bg-destructive text-white",
};

const GLYPH: Record<StatusIconStatus, string> = {
  idle: "•",
  syncing: "↻",
  success: "✓",
  warning: "!",
  error: "×",
};

const LABEL: Record<StatusIconStatus, string> = {
  idle: "Idle",
  syncing: "Syncing",
  success: "Success",
  warning: "Warning",
  error: "Error",
};

/**
 * be-ui's StatusIcon on NSH: a colored chip whose glyph carries the state
 * (the web morphs one SVG path into the next; native glyphs swap with the
 * colors doing the work). Syncing spins.
 */
export function StatusIcon(props: StatusIconProps) {
  const status = props.status ?? "idle";
  return (
    <View
      accessibilityLabel={props.decorative ? undefined : (props.accessibilityLabel ?? LABEL[status])}
      class={cn(
        "items-center justify-center rounded-full font-semibold",
        SIZE_CLASS[props.size ?? "md"],
        CHIP[status],
        props.className,
      )}
    >
      <Text
        class={cn("font-semibold", status === "syncing" ? "animate-spin" : undefined)}
      >
        {GLYPH[status]}
      </Text>
    </View>
  );
}
