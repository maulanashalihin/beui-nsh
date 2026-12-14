import { Text, View } from "nsh";
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageTyping } from "../../components/agents/message";
import { MessageStatus } from "../../components/motion/message-status";

export function Demo() {
  return (
    <View class="w-full max-w-96 gap-3">
      <MessageGroup>
        <Message from="assistant">
          <MessageAvatar label="Ada" />
          <MessageContent>
            <Text class="text-sm">Ship it — the port builds clean.</Text>
          </MessageContent>
        </Message>
        <View class="flex-row justify-end pr-10">
          <MessageStatus status="read" />
        </View>
      </MessageGroup>
      <Message from="user">
        <MessageContent from="user">
          <Text class="text-sm">Nice. Screenshot attached?</Text>
        </MessageContent>
      </Message>
      <Message from="assistant">
        <MessageAvatar label="Ada" />
        <MessageTyping />
      </Message>
      <MessageFooter>
        <Text class="text-xs text-muted-foreground">Sent just now</Text>
      </MessageFooter>
    </View>
  );
}
