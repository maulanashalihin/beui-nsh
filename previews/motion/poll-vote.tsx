import { signal, View } from "nsh";
import { PollVote } from "../../components/motion/poll-vote";

export function Demo() {
  const vote = signal<string | null>(null);
  return (
    <View class="w-full max-w-80">
      <PollVote
        value={vote()}
        onValueChange={(v) => vote.set(v)}
        options={[
          { id: "swift", label: "Swift", votes: 12 },
          { id: "kotlin", label: "Kotlin", votes: 7 },
          { id: "tsx", label: "TSX everywhere", votes: 3 },
        ]}
      />
    </View>
  );
}
