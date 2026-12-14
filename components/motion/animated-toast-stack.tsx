import { effect, Overlay, safeArea, signal, Text, View } from "nsh";
import { Toast, ToastManager, ToastStack, type ToastEntry } from "nsh/base";
import { cn } from "../../lib/utils";

export type ToastKind = "default" | "success" | "error" | "loading";

export interface ToastValue {
  title: string;
  description?: string;
  kind?: ToastKind;
}

const manager = new ToastManager();
const shown = signal<ToastEntry[]>([]);
const expanded = signal(false);
let counter = 0;

const sync = () => shown.set(manager.visible(3));

/** Show a toast from anywhere: `toast("Saved")`, `toast("Failed", "error")`. */
export function toast(title: string, kind?: ToastKind, description?: string): void {
  counter += 1;
  manager.push(`toast-${counter}-${Date.now()}`, { title, kind: kind ?? "default", description } satisfies ToastValue, {
    timeout: 5000,
  });
  sync();
}

/** Dismiss every visible toast. */
export function dismissAllToasts(): void {
  manager.dismissAll();
  sync();
}

const KIND_GLYPH: Record<ToastKind, string> = {
  default: "i",
  success: "✓",
  error: "×",
  loading: "…",
};

const KIND_CLASS: Record<ToastKind, string> = {
  default: "bg-accent/15 text-accent",
  success: "bg-success/15 text-success",
  error: "bg-destructive/15 text-destructive",
  loading: "bg-muted text-muted-foreground",
};

/**
 * be-ui's AnimatedToastStack on NSH's base ToastStack: toasts peek behind
 * each other collapsed and fan out on hover/touch, swipe to dismiss,
 * timed exits — driven by ToastManager's lifecycle. Mount `<Toaster />`
 * once at your app root, then call `toast(...)` from anywhere.
 */
export function Toaster(props: { className?: string }) {
  effect(() => {
    const id = setInterval(() => {
      if (manager.advance(expanded()).changed) sync();
    }, 50);
    return () => clearInterval(id);
  });

  return (
    <Overlay
      class="pointer-events-none inset-x-0 bottom-0 items-center p-4"
      style={{ paddingBottom: safeArea().bottom + 16 }}
    >
      <ToastStack
        placement="bottomCenter"
        onExpandedChange={({ expanded: next }) => expanded.set(next)}
        onCancel={() => {
          const newest = shown().filter((t) => t.status !== "ending").at(-1);
          if (newest) {
            manager.dismiss(newest.id);
            sync();
          }
        }}
        class={cn("w-80 max-w-full", props.className)}
      >
        <Each of={shown()} key={(entry) => entry.id}>
          {(entry) => {
            const item = entry();
            const value = item.value as ToastValue;
            const kind = value.kind ?? "default";
            return (
              <Toast
                transitionStatus={item.status}
                accessibilityLabel={value.title}
                onDismissRequest={() => {
                  manager.dismiss(item.id);
                  sync();
                }}
                swipeDirection="down"
                class="pointer-events-auto flex-row items-center gap-2.5 rounded-full border border-border bg-background/90 px-4 py-3 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.16)] backdrop-blur-md transition-all duration-200"
                startingClass="opacity-0 translate-y-4"
                endingClass="opacity-0 scale-95"
              >
                <View class={cn("size-6 shrink-0 items-center justify-center rounded-full", KIND_CLASS[kind])}>
                  <Text class="text-[11px] font-semibold">{KIND_GLYPH[kind]}</Text>
                </View>
                <View class="flex-1 gap-0.5">
                  <Text class="text-sm font-medium text-foreground">{value.title}</Text>
                  {value.description ? (
                    <Text class="text-xs text-muted-foreground">{value.description}</Text>
                  ) : null}
                </View>
                <Text
                  role="button"
                  accessibilityLabel="Dismiss notification"
                  onPress={() => {
                    manager.dismiss(item.id);
                    sync();
                  }}
                  class="cursor-pointer text-base text-muted-foreground active:text-foreground"
                >
                  {"×"}
                </Text>
              </Toast>
            );
          }}
        </Each>
      </ToastStack>
    </Overlay>
  );
}

/** The demo-facing name: the stack component itself. */
export const AnimatedToastStack = Toaster;
