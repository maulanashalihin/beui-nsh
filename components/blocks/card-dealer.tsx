import { createMotion, LayoutAnimation, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface DealerCard {
  id: string;
  rank: string;
  suit: "♠" | "♥" | "♦" | "♣";
  red?: boolean;
}

export interface CardDealerProps {
  cards: DealerCard[];
  /** Selected card id (controlled). */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
  onCardSelect?: (card: DealerCard) => void;
  cardWidth?: number;
  cardHeight?: number;
  className?: string;
}

function PlayingCard(props: {
  card: DealerCard;
  index: number;
  total: number;
  selected: boolean;
  onPress: () => void;
  width: number;
  height: number;
}) {
  const deal = createMotion({
    enter: "popIn",
    delay: props.index * 90,
    duration: 380,
  });
  const center = (props.total - 1) / 2;
  const offset = props.index - center;
  return (
    <View
      role="button"
      accessibilityLabel={`${props.card.rank} of suits ${props.card.suit}`}
      onPress={props.onPress}
      style={{
        width: props.width,
        marginLeft: props.index === 0 ? 0 : -props.width * 0.45,
        transform: [
          { translateY: props.selected ? -18 : Math.abs(offset) * 3 },
          { rotate: `${offset * 6}deg` },
          ...deal.transform,
        ],
        opacity: deal.opacity,
        zIndex: props.selected ? 20 : props.index,
      }}
      class={cn(
        "cursor-pointer items-center justify-center rounded-2xl border bg-background shadow-md",
        props.selected ? "border-primary ring-2 ring-primary/40" : "border-border",
      )}
    >
      <View style={{ height: props.height }} class="items-center justify-center gap-0.5">
        <Text class={cn("text-xl font-semibold", props.card.red ? "text-destructive" : "text-foreground")}>
          {props.card.rank}
        </Text>
        <Text class={cn("text-base", props.card.red ? "text-destructive" : "text-foreground")}>
          {props.card.suit}
        </Text>
      </View>
    </View>
  );
}

/**
 * be-ui's CardDealer block on NSH: a dealt fan — cards spring in one by
 * one, tilt along the arc, and the picked card lifts out of the hand.
 */
export function CardDealer(props: CardDealerProps) {
  const state = controlled<string | null>(() => props.value, props.defaultValue ?? null, props.onValueChange);
  const pick = (card: DealerCard) => {
    LayoutAnimation.configureNext({ duration: 300, update: { type: "spring", stiffness: 400, damping: 30 } });
    const next = state.get() === card.id ? null : card.id;
    state.set(next);
    if (next) props.onCardSelect?.(card);
  };
  return (
    <View class={cn("w-full items-center gap-3 pt-6", props.className)}>
      <View class="flex-row items-end justify-center px-4">
        <Each of={props.cards} key={(card) => card.id}>
          {(card, index) => (
            <PlayingCard
              card={card()}
              index={index()}
              total={props.cards.length}
              selected={state.get() === card().id}
              onPress={() => pick(card())}
              width={props.cardWidth ?? 84}
              height={props.cardHeight ?? 118}
            />
          )}
        </Each>
      </View>
      <Text class="text-xs text-muted-foreground">
        {state.get()
          ? `Holding ${props.cards.find((c) => c.id === state.get())?.rank}${props.cards.find((c) => c.id === state.get())?.suit ?? ""}`
          : "Tap a card to pick it up"}
      </Text>
    </View>
  );
}
