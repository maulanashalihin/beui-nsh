import { AdaptiveStepper } from "../../components/motion/adaptive-stepper";

export function Demo() {
  return <AdaptiveStepper defaultValue={9} min={0} max={10000} name="Quantity" />;
}
