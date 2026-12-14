import { LayoutAnimation, signal, Text, View } from "nsh";
import { cn } from "../../lib/utils";

export interface CardFolderProps {
  title?: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  /** Show full details by default. Default: false (masked) */
  detailsVisible?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/**
 * be-ui's CardFolder on NSH: the payment card slides up out of its folder
 * sleeve on press; the eye toggles masked ↔ full details.
 */
export function CardFolder(props: CardFolderProps) {
  const open = signal(false);
  const show = signal(props.detailsVisible ?? false);
  const mask = (value: string): string => (show() ? value : "•••• " + value.slice(-4));
  const toggleOpen = () => {
    LayoutAnimation.configureNext({ duration: 420, update: { type: "spring", stiffness: 340, damping: 28 } });
    open.set(!open());
    props.onOpenChange?.(!open());
  };
  return (
    <View class={cn("w-full max-w-80", props.className)}>
      <View
        style={{ transform: [{ translateY: open() ? -52 : 0 }] }}
        class="relative z-10 mx-3 rounded-2xl bg-primary p-4 shadow-md"
      >
        <View class="flex-row items-center justify-between pb-6">
          <Text class="font-mono text-xs text-primary-foreground/70">{"WALLET"}</Text>
          <Text class="text-lg text-primary-foreground">{"▰"}</Text>
        </View>
        <Text class="font-mono text-base tracking-widest text-primary-foreground">
          {show() ? props.cardNumber : mask(props.cardNumber)}
        </Text>
        <View class="flex-row items-center justify-between pt-3">
          <Text class="font-mono text-xs text-primary-foreground/80">
            {show() ? props.expiry : "••/••"}
          </Text>
          <Text class="font-mono text-xs text-primary-foreground/80">
            {show() ? props.cvv : "•••"}
          </Text>
        </View>
      </View>
      <View class="-mt-8 rounded-b-3xl border border-border bg-card px-4 pt-12 pb-4">
        <View class="flex-row items-center justify-between">
          <View class="gap-0.5">
            <Text class="text-sm font-medium text-foreground">{props.title ?? "Default card"}</Text>
            <Text class="text-xs text-muted-foreground">{open() ? "Tap to tuck away" : "Tap the card to slide it out"}</Text>
          </View>
          <View class="flex-row gap-1.5">
            <Text
              role="button"
              accessibilityLabel={show() ? "Hide details" : "Show details"}
              onPress={() => show.set(!show())}
              class="cursor-pointer rounded-full border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground active:bg-muted"
            >
              {show() ? "Hide" : "Reveal"}
            </Text>
            <Text
              role="button"
              accessibilityLabel={open() ? "Close folder" : "Open folder"}
              onPress={toggleOpen}
              class="cursor-pointer rounded-full bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground active:bg-primary/90"
            >
              {open() ? "Close" : "Open"}
            </Text>
          </View>
        </View>
      </View>
      <View
        role="button"
        accessibilityLabel="Toggle card"
        onPress={toggleOpen}
        class="absolute inset-x-0 top-0 h-28 cursor-pointer"
      />
    </View>
  );
}
