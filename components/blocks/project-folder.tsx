import { LayoutAnimation, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface ProjectFolderPreview {
  id: string;
  label: string;
  color: string;
}

export interface ProjectFolderProps {
  title: string;
  description?: string;
  previews: ProjectFolderPreview[];
  count?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/**
 * be-ui's ProjectFolder on NSH: a folder tab that opens with a spring —
 * preview cards fan up out of the folder body, more-count chip trailing.
 */
export function ProjectFolder(props: ProjectFolderProps) {
  const state = controlled(() => props.open, props.defaultOpen ?? false, props.onOpenChange);
  const open = () => state.get();
  const toggle = () => {
    LayoutAnimation.configureNext({ duration: 420, update: { type: "spring", stiffness: 340, damping: 26 } });
    state.set(!open());
  };
  const total = props.count ?? props.previews.length;
  return (
    <View class={cn("w-full max-w-80", props.className)}>
      <View
        role="button"
        accessibilityLabel={`${props.title} folder`}
        onPress={toggle}
        class="ml-3 h-8 w-28 cursor-pointer items-center justify-center rounded-t-xl bg-accent/70"
      >
        <Text class="text-[11px] font-medium text-accent-foreground">{props.title}</Text>
      </View>
      <View
        class={cn(
          "relative overflow-hidden rounded-b-3xl rounded-tr-3xl border border-border bg-card p-4",
          open() ? "pt-24" : "pt-4",
        )}
      >
        <If when={open()}>
          <View class="absolute inset-x-4 top-3 flex-row justify-center gap-2">
            <Each of={props.previews} key={(preview) => preview.id}>
              {(preview, index) => (
                <View
                  style={{
                    backgroundColor: preview().color,
                    transform: [{ rotate: `${(index() - (props.previews.length - 1) / 2) * 7}deg` }],
                  }}
                  class="h-20 w-14 items-center justify-center rounded-xl border border-white/30 shadow-md"
                >
                  <Text class="px-1 text-center text-[10px] font-medium text-white line-clamp-2">
                    {preview().label}
                  </Text>
                </View>
              )}
            </Each>
          </View>
        </If>
        <View class="flex-row items-start justify-between gap-2">
          <View class="flex-1 gap-0.5">
            <Text class="text-sm font-medium text-foreground">{props.title}</Text>
            {props.description ? (
              <Text class="text-xs text-muted-foreground line-clamp-2">
                {props.description}
              </Text>
            ) : null}
          </View>
          <View class="rounded-full bg-muted px-2 py-0.5">
            <Text class="text-[11px] font-medium tabular-nums text-muted-foreground">{`${total}`}</Text>
          </View>
        </View>
        <Text class="pt-2 text-[11px] text-muted-foreground">{open() ? "Fan view" : "Tap to fan open"}</Text>
      </View>
    </View>
  );
}
