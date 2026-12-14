import { View } from "nsh";
import { OrderBook } from "../../components/charts/order-book";

export function Demo() {
  return (
    <View class="w-full max-w-80">
      <OrderBook
        title="ACME/USD"
        baseSymbol="ACME"
        lastPrice={100.24}
        asks={[
          { price: 100.31, size: 14 },
          { price: 100.28, size: 9 },
          { price: 100.26, size: 22 },
        ]}
        bids={[
          { price: 100.22, size: 18 },
          { price: 100.19, size: 7 },
          { price: 100.15, size: 31 },
        ]}
      />
    </View>
  );
}
