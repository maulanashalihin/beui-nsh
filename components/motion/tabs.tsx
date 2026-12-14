import { Text, View, type JSX } from "nsh";
import { Tab, Tabs as BaseTabs } from "nsh/base";
import { cn } from "../../lib/utils";

export interface TabItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  /** The current tab's value. */
  value: string;
  /** Called with the pressed tab's value; also set `value` to select it. */
  onValueChange: (value: string) => void;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's pill Tabs on NSH's base Tabs: muted track, primary pill indicator
 * that travels to the selected tab natively (SPRING_LAYOUT's web role).
 * Content is the app's: switch it from `value`, as on the web.
 */
export function Tabs(props: TabsProps) {
  return (
    <BaseTabs
      orientation="horizontal"
      accessibilityLabel={props.accessibilityLabel}
      indicatorClass="inset-y-1 rounded-full bg-primary shadow-sm"
      class={cn("flex-row self-start rounded-full bg-muted p-1", props.className)}
    >
      <Each of={props.items} key={(item) => item.value}>
        {(item) => {
          const tab = item();
          return (
            <Tab
              selected={props.value === tab.value}
              disabled={tab.disabled}
              onPress={() => props.onValueChange(tab.value)}
              class="group h-8 cursor-pointer items-center justify-center rounded-full px-3.5 disabled:cursor-not-allowed"
            >
              <Text class="text-sm font-medium text-muted-foreground group-selected:text-primary-foreground">
                {tab.label}
              </Text>
            </Tab>
          );
        }}
      </Each>
    </BaseTabs>
  );
}

/** A tab panel: the content shown for the selected tab. */
export function TabsContent(props: { className?: string; children?: JSX.Element }) {
  return <View class={cn("pt-3", props.className)}>{props.children}</View>;
}
