import { signal, Text } from "nsh";
import { Button } from "../../components/motion/button";
import { CenterMorphModal } from "../../components/motion/center-morph-modal";

export function Demo() {
  const open = signal(false);
  return (
    <CenterMorphModal
      label="Upgrade to Pro"
      title="beUI Pro"
      description="Premium animated sections and full templates, editable source included."
      open={open()}
      onOpenChange={(v) => open.set(v)}
      footer={
        <>
          <Button variant="ghost" size="sm" onPress={() => open.set(false)}>
            <Text>Later</Text>
          </Button>
          <Button size="sm" onPress={() => open.set(false)}>
            <Text>Upgrade</Text>
          </Button>
        </>
      }
    />
  );
}
