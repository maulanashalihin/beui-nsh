import { signal, Text, View } from "nsh";
import { Input as BaseInput } from "nsh/base";
import { SendButton } from "../motion/send-button";
import { Select } from "../motion/select";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface PromptModel {
  id: string;
  label: string;
}

export interface PromptInputProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Model choices for the picker pill. */
  models?: PromptModel[];
  model?: string;
  defaultModel?: string;
  onModelChange?: (model: string) => void;
  /** Extra action glyphs left of send, e.g. attach ("📎"). */
  actions?: { id: string; glyph: string; label: string }[];
  onAction?: (id: string) => void;
  /** Called on send (button or Return). */
  onSubmit?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * be-ui's PromptInput on NSH: rounded-3xl multiline field (brand rule for
 * multi-line inputs) with model pill, action glyphs and a send plane that
 * flies on submit. Return submits; Shift+Return breaks the line (native).
 */
export function PromptInput(props: PromptInputProps) {
  const valueState = controlled(() => props.value, props.defaultValue ?? "", props.onValueChange);
  const [model, setModel] = [props.model, props.onModelChange] as const;
  const currentModel = signal(props.defaultModel ?? props.models?.[0]?.id ?? "");
  const effectiveModel = () => model ?? currentModel();
  const submit = () => {
    const text = valueState.get().trim();
    if (!text) return;
    props.onSubmit?.(text);
    valueState.set("");
  };
  return (
    <View class={cn("w-full gap-2 rounded-3xl border border-border bg-card p-2", props.className)}>
      <BaseInput
        multiline
        value={valueState.get()}
        onChange={({ value }) => valueState.set(value)}
        onSubmit={submit}
        submitBehavior="submit"
        placeholder={props.placeholder ?? "Message…"}
        disabled={props.disabled}
        accessibilityLabel="Message"
        class="min-h-12 w-full rounded-2xl bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
      />
      <View class="flex-row items-center justify-between px-1 pb-1">
        <View class="flex-row items-center gap-1.5">
          <If when={(props.models ?? []).length > 0}>
            <Select
              value={effectiveModel() || null}
              onChange={(v) => {
                if (v) {
                  currentModel.set(v);
                  props.onModelChange?.(v);
                }
              }}
              accessibilityLabel="Model"
              items={(props.models ?? []).map((m) => ({ value: m.id, label: m.label }))}
              className="h-8 px-3 text-xs"
            />
          </If>
          <Each of={props.actions ?? []} key={(action) => action.id}>
            {(action) => {
              const item = action();
              return (
                <Text
                  role="button"
                  accessibilityLabel={item.label}
                  onPress={() => props.onAction?.(item.id)}
                  class="size-8 cursor-pointer rounded-full text-center text-sm text-muted-foreground active:bg-muted active:text-foreground"
                >
                  {item.glyph}
                </Text>
              );
            }}
          </Each>
        </View>
        <SendButton accessibilityLabel="Send message" disabled={props.disabled} onSend={submit} />
      </View>
    </View>
  );
}
