import { View, type JSX } from "nsh";
import { cn } from "../../lib/utils";

export interface AspectRatioProps {
  /** Width / height. Default: 16 / 9 */
  ratio?: number;
  className?: string;
  children?: JSX.Element;
}

/** be-ui's AspectRatio on NSH: a box keeping its ratio, child filling it. */
export function AspectRatio(props: AspectRatioProps) {
  return (
    <View
      style={{ aspectRatio: props.ratio ?? 16 / 9 }}
      class={cn("w-full overflow-hidden", props.className)}
    >
      {props.children}
    </View>
  );
}
