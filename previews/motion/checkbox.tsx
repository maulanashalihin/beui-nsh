import { signal } from "nsh";
import { Checkbox } from "../../components/motion/checkbox";

export function Demo() {
  const updates = signal(true);
  const all = signal(false);
  return (
    <>
      <Checkbox
        checked={updates()}
        onCheckedChange={(v) => updates.set(v)}
        label="Product updates"
        description="New components, once a month."
      />
      <Checkbox
        checked={all()}
        indeterminate
        onCheckedChange={(v) => all.set(v)}
        label="Select all (mixed)"
      />
    </>
  );
}
