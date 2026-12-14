import { View } from "nsh";
import { AvailabilityScheduler } from "../../components/blocks/availability-scheduler";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <AvailabilityScheduler defaultValue={["mon-9", "mon-10", "tue-10", "wed-14"]} />
    </View>
  );
}
