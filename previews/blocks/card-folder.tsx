import { View } from "nsh";
import { CardFolder } from "../../components/blocks/card-folder";

export function Demo() {
  return (
    <View class="w-full max-w-80 pt-16">
      <CardFolder title="Everyday card" cardNumber="4242 4242 4242 4242" expiry="12/28" cvv="123" />
    </View>
  );
}
