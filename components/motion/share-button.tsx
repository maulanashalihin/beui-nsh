import { signal, Text, View } from "nsh";
import { Button as BaseButton, Popover } from "nsh/base";
import { cn } from "../../lib/utils";

export interface ShareAction {
  id: string;
  label: string;
}

export interface ShareButtonProps {
  /** Menu of actions; defaults to copy link / email / message. */
  actions?: ShareAction[];
  /** Called with the picked action's id. */
  onAction?: (id: string) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

const DEFAULT_ACTIONS: ShareAction[] = [
  { id: "copy", label: "Copy link" },
  { id: "email", label: "Email" },
  { id: "message", label: "Message" },
];

/**
 * be-ui's ShareButton on NSH. The web fans its actions on an arc; native
 * popovers anchor a panel to the trigger, so the actions list in a brand
 * floating panel instead — same choices, platform-idiomatic container.
 */
export function ShareButton(props: ShareButtonProps) {
  const open = signal(false);
  const actions = props.actions ?? DEFAULT_ACTIONS;
  return (
    <Popover
      open={open()}
      onOpenChange={({ open: next }) => open.set(next)}
      popupClass="min-w-44 rounded-2xl border border-border bg-background p-2 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)]"
      trigger={
        <View class="h-9 flex-row cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 focus-visible:ring-2 focus-visible:ring-ring">
          <Text class="text-sm text-muted-foreground">{"⤴"}</Text>
          <Text class="text-sm font-medium text-foreground">Share</Text>
        </View>
      }
      class={props.className}
    >
      <View class="gap-0.5">
        <Each of={actions} key={(action) => action.id}>
          {(action) => {
            const item = action();
            return (
              <BaseButton
                accessibilityLabel={item.label}
                onPress={() => {
                  props.onAction?.(item.id);
                  open.set(false);
                }}
                class="h-8 cursor-pointer flex-row items-center rounded-lg px-3 hover:bg-muted active:bg-muted"
              >
                <Text class="text-sm text-foreground">{item.label}</Text>
              </BaseButton>
            );
          }}
        </Each>
      </View>
    </Popover>
  );
}
