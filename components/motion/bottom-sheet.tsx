import { Text, View, type JSX } from "nsh";
import { Sheet, type SheetDetent } from "nsh/base";
import { cn } from "../../lib/utils";

export interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  /** Resting heights; default ["medium", "large"]. */
  detents?: SheetDetent[];
  /** Footer pinned at the visible panel's bottom. */
  footer?: JSX.Element;
  children?: JSX.Element;
  className?: string;
}

/**
 * be-ui's BottomSheet on NSH's base Sheet: drag between detents, swipe
 * down to dismiss past the smallest, grabber handle, safe-area padding.
 */
export function BottomSheet(props: BottomSheetProps) {
  return (
    <Sheet
      open={props.open}
      onOpenChange={({ open }) => props.onOpenChange(open)}
      side="bottom"
      detents={props.detents ?? ["medium", "large"]}
      closeOnSwipe
      grabber
      grabberClass="mt-2 h-1.5 w-9 self-center rounded-full bg-border-strong"
      grabberAccessibilityLabel="Resize panel"
      backdropClass="bg-black/40"
      popupClass={cn(
        "w-full gap-3 rounded-t-2xl bg-background px-4 pt-2 pb-[calc(env(safe-area-inset-bottom)+16px)]",
        props.className,
      )}
      accessibilityLabel={props.title}
      footer={props.footer}
      footerClass="border-t border-border px-4 py-3"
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
