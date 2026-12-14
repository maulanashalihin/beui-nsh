import { Text, View, type JSX } from "nsh";
import { Sheet } from "nsh/base";
import { cn } from "../../lib/utils";

export type DrawerSide = "left" | "right" | "top" | "bottom";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Edge the drawer slides from. Default: "right" */
  side?: DrawerSide;
  title?: string;
  description?: string;
  /** Footer content pinned at the panel's bottom. */
  footer?: JSX.Element;
  children?: JSX.Element;
  className?: string;
}

/**
 * be-ui's Drawer on NSH's base Sheet: panel on an edge over a backdrop,
 * closing on backdrop press / Escape / back. Panel corners facing the
 * page are rounded-2xl; the viewport edge stays square (brand rule).
 */
export function Drawer(props: DrawerProps) {
  const side = props.side ?? "right";
  const panelClass =
    side === "left"
      ? "h-full w-72 gap-3 overflow-hidden rounded-r-2xl bg-background p-4 pb-[calc(env(safe-area-inset-bottom)+16px)]"
      : side === "right"
        ? "h-full w-72 gap-3 overflow-hidden rounded-l-2xl bg-background p-4 pb-[calc(env(safe-area-inset-bottom)+16px)]"
        : side === "top"
          ? "w-full gap-3 rounded-b-2xl bg-background p-4 pt-[calc(env(safe-area-inset-top)+12px)]"
          : "w-full gap-3 rounded-t-2xl bg-background p-4 pb-[calc(env(safe-area-inset-bottom)+16px)]";
  return (
    <Sheet
      open={props.open}
      onOpenChange={({ open }) => props.onOpenChange(open)}
      side={side}
      closeOnSwipe={side === "right" || side === "left"}
      grabber={side === "bottom"}
      grabberClass="mt-2 h-1.5 w-9 self-center rounded-full bg-border-strong"
      grabberAccessibilityLabel="Resize"
      backdropClass="bg-black/40"
      popupClass={cn(panelClass, props.className)}
      accessibilityLabel={props.title}
      footer={props.footer}
    >
      <View class="gap-1.5">
        {props.title ? (
          <Text class="text-base font-medium text-foreground">{props.title}</Text>
        ) : null}
        {props.description ? (
          <Text class="text-sm text-muted-foreground">{props.description}</Text>
        ) : null}
        {props.children}
      </View>
    </Sheet>
  );
}
