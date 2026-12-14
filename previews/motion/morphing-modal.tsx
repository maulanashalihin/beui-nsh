import { signal, Text } from "nsh";
import { Button } from "../../components/motion/button";
import { MorphingModal } from "../../components/motion/morphing-modal";

export function Demo() {
  const open = signal(false);
  return (
    <MorphingModal
      label="Delete project"
      title="Delete this project?"
      description="This permanently removes the project and its components."
      open={open()}
      onOpenChange={(v) => open.set(v)}
      footer={
        <>
          <Button variant="ghost" size="sm" onPress={() => open.set(false)}>
            <Text>Cancel</Text>
          </Button>
          <Button size="sm" onPress={() => open.set(false)}>
            <Text>Delete</Text>
          </Button>
        </>
      }
    />
  );
}
