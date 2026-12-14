import { View } from "nsh";
import { FlightSeatMap } from "../../components/blocks/flight-seat-map";

export function Demo() {
  return (
    <View class="w-full max-w-80">
      <FlightSeatMap rows={6} taken={["1A", "1B", "3C", "4F", "5D"]} defaultValue={["2C"]} />
    </View>
  );
}
