import { Scroll, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface TimelineEvent {
  id: string;
  date: string;
  label: string;
  detail?: string;
}

export interface TimelineProps {
  events: TimelineEvent[];
  /** Selected event id (controlled). */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  className?: string;
}

/**
 * be-ui's Timeline on NSH: a horizontal rail of events in a scroll view —
 * dots on the line, date above, label below; pressing a dot selects and
 * lifts it. (The web's scrubber ruler is a later refinement.)
 */
export function Timeline(props: TimelineProps) {
  const state = controlled(() => props.value, props.defaultValue ?? props.events[0]?.id ?? "", props.onValueChange);
  return (
    <Scroll horizontal class={cn("w-full", props.className)} accessibilityLabel="Timeline">
      <View class="flex-row items-start px-3 pt-6 pb-2">
        <Each of={props.events} key={(event) => event.id}>
          {(event, index) => {
            const item = event();
            const selected = () => state.get() === item.id;
            return (
              <View class="w-36 shrink-0">
                <View class="relative flex-row items-center">
                  {index() > 0 ? <View class="absolute left-0 h-px w-1/2 bg-border" /> : null}
                  {index() < props.events.length - 1 ? (
                    <View class="absolute right-0 h-px w-1/2 bg-border" />
                  ) : null}
                  <View class="flex-1 flex-row justify-center">
                    <View
                      role="button"
                      accessibilityLabel={`${item.date}: ${item.label}`}
                      onPress={() => state.set(item.id)}
                      class={cn(
                        "size-3.5 cursor-pointer rounded-full border-2 transition-all",
                        selected() ? "scale-125 border-primary bg-primary" : "border-border-strong bg-background hover:border-primary",
                      )}
                    />
                  </View>
                </View>
                <View class="items-center gap-0.5 px-2 pt-2">
                  <Text class="font-mono text-[11px] text-muted-foreground">{item.date}</Text>
                  <Text
                    class={cn(
                      "text-center text-sm line-clamp-2",
                      selected() ? "font-medium text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {item.label}
                  </Text>
                  {item.detail ? (
                    <Text class="text-center text-xs text-muted-foreground line-clamp-2">
                      {item.detail}
                    </Text>
                  ) : null}
                </View>
              </View>
            );
          }}
        </Each>
      </View>
    </Scroll>
  );
}
