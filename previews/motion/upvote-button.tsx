import { View } from "nsh";
import { UpvoteButton } from "../../components/motion/upvote-button";

export function Demo() {
  return (
    <View class="flex-row items-start gap-3">
      <UpvoteButton count={42} />
      <UpvoteButton count={42} orientation="vertical" defaultVoted />
    </View>
  );
}
