import { createMotion, Text, View, type JSX } from "nsh";
import { Tabs } from "../motion/tabs";
import { SPRING_MORPH } from "../../lib/ease";
import { cn } from "../../lib/utils";

export interface MorphingTab {
  id: string;
  label: string;
  content: JSX.Element;
}

export interface MorphingTabsProps {
  items: MorphingTab[];
  value: string;
  onValueChange: (id: string) => void;
  accessibilityLabel?: string;
  className?: string;
}

function MorphContent(props: { tabId: string; children?: JSX.Element }) {
  const motion = createMotion({ enter: "fadeInUp", spring: SPRING_MORPH, duration: 320 });
  return (
    <View style={motion.style} class="pt-3">
      {props.children}
    </View>
  );
}

/**
 * be-ui's MorphingTabs block on NSH: the traveling pill track (base Tabs)
 * with panel content that morphs in on SPRING_MORPH per tab change —
 * remounted per branch, so the enter motion replays each switch.
 */
export function MorphingTabs(props: MorphingTabsProps) {
  return (
    <View class={cn("w-full gap-1", props.className)}>
      <Tabs
        items={props.items.map((item) => ({ value: item.id, label: item.label }))}
        value={props.value}
        onValueChange={props.onValueChange}
        accessibilityLabel={props.accessibilityLabel ?? "Tabs"}
      />
      <Each of={props.items} key={(item) => item.id}>
        {(item) => {
          const tab = item();
          return (
            <If when={props.value === tab.id}>
              <MorphContent tabId={tab.id}>
                {tab.content}
              </MorphContent>
            </If>
          );
        }}
      </Each>
    </View>
  );
}
