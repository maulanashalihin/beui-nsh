import { Scroll, Text, View } from "nsh";
import { cn } from "../../lib/utils";

export interface BracketMatch {
  id: string;
  home: string;
  away: string;
  homeScore?: number;
  awayScore?: number;
  /** Winner advances; null while undecided. */
  winner?: string | null;
}

export interface BracketRound {
  name: string;
  matches: BracketMatch[];
}

export interface KnockoutBracketProps {
  rounds: BracketRound[];
  title?: string;
  accessibilityLabel?: string;
  className?: string;
}

function MatchCard(props: { match: BracketMatch }) {
  const row = (team: string, score?: number, won?: boolean) => (
    <View class="flex-row items-center justify-between px-3 py-2">
      <Text
        class={cn(
          "text-sm",
          won ? "font-semibold text-foreground" : "text-muted-foreground",
        )}
      >
        {team}
      </Text>
      <Text class="font-mono text-sm tabular-nums text-muted-foreground">
        {score === undefined ? "–" : `${score}`}
      </Text>
    </View>
  );
  const m = props.match;
  return (
    <View class="w-48 overflow-hidden rounded-2xl border border-border bg-card">
      {row(m.home, m.homeScore, m.winner === m.home)}
      <View class="mx-3 h-px bg-border" />
      {row(m.away, m.awayScore, m.winner === m.away)}
    </View>
  );
}

/**
 * be-ui's KnockoutBracket on NSH: tournament rounds as scrolling columns
 * of match cards, winners bolded as they advance right.
 */
export function KnockoutBracket(props: KnockoutBracketProps) {
  return (
    <View class={cn("w-full gap-2", props.className)}>
      {props.title ? (
        <Text class="text-sm font-medium text-foreground">{props.title}</Text>
      ) : null}
      <Scroll horizontal accessibilityLabel={props.accessibilityLabel ?? "Tournament bracket"}>
        <View class="flex-row gap-6 px-1 py-1">
          <Each of={props.rounds} key={(round) => round.name}>
            {(round) => (
              <View class="gap-3">
                <Text class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {round().name}
                </Text>
                <View class="gap-3">
                  <Each of={round().matches} key={(match) => match.id}>
                    {(match) => <MatchCard match={match()} />}
                  </Each>
                </View>
              </View>
            )}
          </Each>
        </View>
      </Scroll>
    </View>
  );
}
