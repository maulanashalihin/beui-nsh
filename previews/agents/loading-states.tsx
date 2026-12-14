import { View } from "nsh";
import { LoadingStates } from "../../components/agents/loading-states";

export function Demo() {
  return (
    <View class="w-full max-w-80 gap-3">
      <LoadingStates variant="typing" />
      <LoadingStates variant="thinking" label="Thinking…" />
      <LoadingStates variant="spinner" label="Fetching sources" />
      <LoadingStates variant="shimmer" />
    </View>
  );
}
