import { signal } from "nsh";
import { RangeSlider } from "../../components/motion/range-slider";

export function Demo() {
  const volume = signal(40);
  const range = signal<[number, number]>([20, 80]);
  return (
    <>
      <RangeSlider label="Volume" value={volume()} onChange={(v) => volume.set(v as number)} />
      <RangeSlider label="Range" value={range()} min={0} max={100} onChange={(v) => range.set(v as [number, number])} />
    </>
  );
}
