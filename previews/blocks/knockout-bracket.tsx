import { View } from "nsh";
import { KnockoutBracket } from "../../components/blocks/knockout-bracket";

export function Demo() {
  return (
    <View class="w-full max-w-2xl">
      <KnockoutBracket
        title="Winter Cup"
        rounds={[
          {
            name: "Quarter-finals",
            matches: [
              { id: "qf1", home: "Ada", away: "Grace", homeScore: 3, awayScore: 1, winner: "Ada" },
              { id: "qf2", home: "Alan", away: "Edsger", homeScore: 2, awayScore: 2, winner: "Alan" },
              { id: "qf3", home: "Radia", away: "Barbara", homeScore: 1, awayScore: 0, winner: "Radia" },
              { id: "qf4", home: "Donald", away: "Margaret", homeScore: 0, awayScore: 2, winner: "Margaret" },
            ],
          },
          {
            name: "Semi-finals",
            matches: [
              { id: "sf1", home: "Ada", away: "Alan", winner: "Ada" },
              { id: "sf2", home: "Radia", away: "Margaret" },
            ],
          },
          {
            name: "Final",
            matches: [{ id: "f1", home: "Ada", away: "TBD" }],
          },
        ]}
      />
    </View>
  );
}
