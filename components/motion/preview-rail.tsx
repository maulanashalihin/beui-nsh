import { Image, LayoutAnimation, Scroll, Text, View, type JSX } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface PreviewRailItem {
  id: string;
  label: string;
  /** Thumbnail/main image URL. */
  image?: string;
}

export interface PreviewRailProps {
  items: PreviewRailItem[];
  /** Custom main preview per item; defaults to the item image. */
  renderPreview?: (item: PreviewRailItem) => JSX.Element;
  activeId?: string;
  defaultActiveId?: string;
  onActiveChange?: (id: string) => void;
  /** "horizontal" rail under the preview (default) or "vertical" beside. */
  orientation?: "horizontal" | "vertical";
  /** Main preview height (horizontal) or width (vertical). Default: 200 */
  previewSize?: number;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's PreviewRail on NSH: a thumbnail rail synced to a main preview —
 * tapping a thumb cross-fades the stage (layout animation) and rings the
 * active thumb.
 */
export function PreviewRail(props: PreviewRailProps) {
  const state = controlled(() => props.activeId, props.defaultActiveId ?? props.items[0]?.id ?? "", props.onActiveChange);
  const active = () => props.items.find((i) => i.id === state.get()) ?? props.items[0];
  const pick = (id: string) => {
    LayoutAnimation.configureNext({ duration: 300, create: { type: "easeOut", property: "opacity" }, update: { type: "easeInEaseOut" } });
    state.set(id);
  };
  const vertical = props.orientation === "vertical";
  const thumb = (item: PreviewRailItem) => (
    <View
      role="button"
      accessibilityLabel={item.label}
      onPress={() => pick(item.id)}
      class={cn(
        "size-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2",
        state.get() === item.id ? "border-primary" : "border-transparent opacity-70 hover:opacity-100",
      )}
    >
      {item.image ? (
        <Image src={item.image} class="h-full w-full" />
      ) : (
        <View class="h-full w-full items-center justify-center bg-muted">
          <Text class="text-xs font-medium text-foreground">{item.label.slice(0, 1)}</Text>
        </View>
      )}
    </View>
  );
  const stage = (
    <View
      style={vertical ? { width: props.previewSize ?? 240, height: 240 } : { height: props.previewSize ?? 200 }}
      class={cn(
        "overflow-hidden rounded-2xl border border-border bg-muted",
        vertical ? "shrink-0" : "w-full",
      )}
    >
      <If when={active() !== undefined}>
        {props.renderPreview ? (
          props.renderPreview(active())
        ) : active()?.image ? (
          <Image src={active()?.image} class="h-full w-full" accessibilityLabel={active()?.label} />
        ) : (
          <View class="h-full items-center justify-center">
            <Text class="text-sm font-medium text-foreground">{active()?.label}</Text>
          </View>
        )}
      </If>
    </View>
  );
  return (
    <View
      accessibilityLabel={props.accessibilityLabel ?? "Preview rail"}
      class={cn("gap-2", vertical ? "flex-row" : "flex-col", props.className)}
      style={vertical ? { height: 240 } : undefined}
    >
      {vertical ? (
        <>
          <Scroll class="shrink-0">
            <View class="flex-col gap-2">{props.items.map((item) => thumb(item))}</View>
          </Scroll>
          {stage}
        </>
      ) : (
        <>
          {stage}
          <Scroll horizontal class="w-full">
            <View class="flex-row gap-2">{props.items.map((item) => thumb(item))}</View>
          </Scroll>
        </>
      )}
    </View>
  );
}

