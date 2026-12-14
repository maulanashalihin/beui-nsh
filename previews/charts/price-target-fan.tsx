import { View } from "nsh";
import { PriceTargetFan } from "../../components/charts/price-target-fan";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <PriceTargetFan
        title="12-month outlook"
        currentPrice={100}
        targets={[
          { label: "Bull", price: 168, color: "#2fae6e" },
          { label: "Base", price: 132, color: "#17a8c2" },
          { label: "Bear", price: 84, color: "#d8453d" },
        ]}
      />
    </View>
  );
}
