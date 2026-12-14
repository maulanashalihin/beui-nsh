import { signal, View } from "nsh";
import { Alert } from "../../components/motion/alert";

export function Demo() {
  const dismissed = signal(false);
  return (
    <View class="w-full max-w-96 gap-2">
      <Alert
        variant="success"
        title="Saved"
        description="Your changes are live."
      />
      <Alert
        variant="warning"
        title="Session expiring"
        description="You will be signed out in 5 minutes."
      />
      <If when={!dismissed()}>
        <Alert
          variant="destructive"
          title="Payment failed"
          description="Check the card on file."
          onClose={() => dismissed.set(true)}
        />
      </If>
    </View>
  );
}
