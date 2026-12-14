import { Picker, signal, Text, View } from "nsh";
import { Button } from "../motion/button";
import { cn } from "../../lib/utils";

export interface UploadedFile {
  name: string;
  size: number;
}

export interface FileUploadProps {
  /** Called with the full file list after every change. */
  onChange?: (files: UploadedFile[]) => void;
  /** Pick several files at once. Default: true */
  multiple?: boolean;
  disabled?: boolean;
  className?: string;
}

const formatSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

/**
 * be-ui's FileUpload block on NSH: the system file picker (native dialog
 * per platform) fills a chip list; chips remove individually. The web's
 * drag-and-drop zone has no native equivalent — the picker is the
 * platform's own drop.
 */
export function FileUpload(props: FileUploadProps) {
  const files = signal<UploadedFile[]>([]);
  const error = signal<string | null>(null);
  const publish = (next: UploadedFile[]) => {
    files.set(next);
    props.onChange?.(next);
  };
  return (
    <View class={cn("w-full max-w-80 gap-2", props.className)}>
      <Button
        variant="secondary"
        disabled={props.disabled}
        onPress={() => {
          void Picker.pickFiles({ multiple: props.multiple ?? true })
            .then((picked) => {
              error.set(null);
              publish([...files(), ...picked.map((f) => ({ name: f.name, size: f.size }))]);
            })
            .catch(() => error.set("Could not open the file picker."));
        }}
      >
        <Text>{"⇪ Choose files"}</Text>
      </Button>
      <If when={error() !== null}>
        <Text class="text-xs text-destructive">{error() ?? ""}</Text>
      </If>
      <View class="flex-row flex-wrap gap-1.5">
        <Each of={files()} key={(file) => `${file.name}-${file.size}`}>
          {(file) => {
            const item = file();
            return (
              <View class="flex-row items-center gap-1.5 rounded-full border border-border bg-card py-1 pr-2 pl-3">
                <Text class="text-xs text-foreground">{`${item.name} · ${formatSize(item.size)}`}</Text>
                <Text
                  role="button"
                  accessibilityLabel={`Remove ${item.name}`}
                  onPress={() => publish(files().filter((f) => f !== item))}
                  class="cursor-pointer text-xs text-muted-foreground active:text-foreground"
                >
                  {"×"}
                </Text>
              </View>
            );
          }}
        </Each>
      </View>
      <If when={files().length === 0}>
        <Text class="text-xs text-muted-foreground">No files yet.</Text>
      </If>
    </View>
  );
}
