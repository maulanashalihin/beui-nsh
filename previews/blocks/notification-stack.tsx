import { View } from "nsh";
import { NotificationStack } from "../../components/blocks/notification-stack";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <NotificationStack
        notifications={[
          { id: "1", title: "Deploy finished", body: "v2.4.1 is live.", time: "2m" },
          { id: "2", title: "Ada mentioned you", body: "“Ship it?”", time: "18m" },
          { id: "3", title: "Weekly digest", body: "Components up 12%.", time: "1h" },
        ]}
      />
    </View>
  );
}
