import { View } from "nsh";
import { ExpandableButton, ExpandableChip } from "../../components/motion/expandable-control";

export function Demo() {
  return (
    <View class="gap-3">
      <ExpandableButton icon="♡" label="Like" />
      <ExpandableChip icon="＋" label="Add" />
    </View>
  );
}
