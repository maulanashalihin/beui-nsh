import { View } from "nsh";
import { SwapWidget } from "../../components/blocks/swap";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <SwapWidget
        tokens={[
          { id: "eth", symbol: "ETH", name: "Ethereum", price: 3400, balance: 2.5 },
          { id: "usdc", symbol: "USDC", name: "USD Coin", price: 1, balance: 4200 },
          { id: "acme", symbol: "ACME", name: "Acme Token", price: 12.4, balance: 80 },
        ]}
      />
    </View>
  );
}
