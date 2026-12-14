import { View } from "nsh";
import { PredictionMarket } from "../../components/blocks/prediction-market";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <PredictionMarket
        question="Will NSH hit 1.0 by March?"
        outcomes={[
          { id: "yes", label: "Yes", price: 64 },
          { id: "no", label: "No", price: 36 },
        ]}
      />
    </View>
  );
}
