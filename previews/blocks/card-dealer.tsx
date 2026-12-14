import { View } from "nsh";
import { CardDealer } from "../../components/blocks/card-dealer";

export function Demo() {
  return (
    <View class="w-full max-w-96 pt-4">
      <CardDealer
        cards={[
          { id: "1", rank: "A", suit: "♠" },
          { id: "2", rank: "K", suit: "♥", red: true },
          { id: "3", rank: "Q", suit: "♦", red: true },
          { id: "4", rank: "7", suit: "♣" },
          { id: "5", rank: "3", suit: "♠" },
        ]}
      />
    </View>
  );
}
