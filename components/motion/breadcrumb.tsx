import { Text, View } from "nsh";
import { cn } from "../../lib/utils";

export interface BreadcrumbItemData {
  label: string;
  /** Press handler; omit on the current page. */
  onPress?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItemData[];
  className?: string;
}

/**
 * be-ui's Breadcrumb on NSH: a muted trail with › separators; the last item
 * is the current page. The web's maxItems collapsing (… menu) is not ported
 * yet — see PORTING.md.
 */
export function Breadcrumb(props: BreadcrumbProps) {
  return (
    <View class={cn("flex-row flex-wrap items-center gap-1.5", props.className)}>
      <Each of={props.items} key={(item, index) => `${item.label}-${index}`}>
        {(item, index) => {
          const entry = item();
          const current = index() === props.items.length - 1;
          return (
            <View class="flex-row items-center gap-1.5">
              <If when={index() > 0}>
                <Text class="text-sm text-muted-foreground">{"›"}</Text>
              </If>
              <Text
                role={current ? undefined : "button"}
                accessibilityLabel={entry.label}
                onPress={current ? undefined : entry.onPress}
                class={`text-sm ${current ? "font-medium text-foreground" : "cursor-pointer text-muted-foreground active:text-foreground"}`}
              >
                {entry.label}
              </Text>
            </View>
          );
        }}
      </Each>
    </View>
  );
}
