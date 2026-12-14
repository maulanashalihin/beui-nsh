import { setTheme, signal, Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { DARK_THEME, LIGHT_THEME } from "../../lib/theme";
import { cn } from "../../lib/utils";

export type ThemeMode = "system" | "light" | "dark";

export interface ThemeToggleProps {
  mode?: ThemeMode;
  defaultMode?: ThemeMode;
  onModeChange?: (mode: ThemeMode) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  className?: string;
}

const NEXT: Record<ThemeMode, ThemeMode> = {
  system: "dark",
  dark: "light",
  light: "system",
};

const GLYPH: Record<ThemeMode, string> = {
  system: "◐",
  light: "☀",
  dark: "☾",
};

const LABEL: Record<ThemeMode, string> = {
  system: "System theme",
  light: "Light theme",
  dark: "Dark theme",
};

/**
 * be-ui's ThemeToggle on NSH: cycles system → dark → light with
 * `setTheme` (the same theme objects nsh.json declares), announced by
 * glyph. On the web this rode next-themes; native appearance is the
 * platform's, and setTheme overrides it whole.
 */
export function ThemeToggle(props: ThemeToggleProps) {
  const internal = signal<ThemeMode>(props.defaultMode ?? "system");
  const mode = (): ThemeMode => props.mode ?? internal();
  const apply = (next: ThemeMode) => {
    if (next === "dark") setTheme(DARK_THEME);
    else if (next === "light") setTheme(LIGHT_THEME);
    else setTheme(null);
  };
  return (
    <BaseButton
      accessibilityLabel={props.accessibilityLabel ?? `Theme: ${LABEL[mode()]}`}
      disabled={props.disabled}
      onPress={() => {
        const next = NEXT[mode()];
        internal.set(next);
        apply(next);
        props.onModeChange?.(next);
      }}
      class={cn(
        "size-10 cursor-pointer flex-row items-center justify-center rounded-full border border-border bg-card text-foreground",
        "hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        props.className,
      )}
    >
      <Text class="text-base">{GLYPH[mode()]}</Text>
    </BaseButton>
  );
}
