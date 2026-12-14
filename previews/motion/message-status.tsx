import { View } from "nsh";
import { MessageStatus } from "../../components/motion/message-status";

export function Demo() {
  return (
    <View class="gap-1.5">
      <MessageStatus status="sending" showLabel />
      <MessageStatus status="sent" showLabel />
      <MessageStatus status="delivered" showLabel />
      <MessageStatus status="read" showLabel />
    </View>
  );
}
