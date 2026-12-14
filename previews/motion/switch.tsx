import { signal } from "nsh";
import { Switch } from "../../components/motion/switch";

export function Demo() {
  const wifi = signal(true);
  const sync = signal(false);
  return (
    <>
      <Switch checked={wifi()} onCheckedChange={(v) => wifi.set(v)} label="Wi-Fi" />
      <Switch checked={sync()} onCheckedChange={(v) => sync.set(v)} label="Sync over cellular" disabled />
    </>
  );
}
