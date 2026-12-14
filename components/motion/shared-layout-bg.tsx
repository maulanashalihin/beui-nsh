import { Tabs } from "./tabs";

export interface SharedLayoutBgItem {
  id: string;
  label: string;
}

export interface SharedLayoutBgProps {
  items: SharedLayoutBgItem[];
  value: string;
  onValueChange: (id: string) => void;
  accessibilityLabel?: string;
  className?: string;
}

/**
 * be-ui's SharedLayoutBg on NSH: the segmented pill whose background
 * travels between tabs — the base Tabs indicator does this natively
 * (the same job framer-motion's layoutId did on the web).
 */
export function SharedLayoutBg(props: SharedLayoutBgProps) {
  return (
    <Tabs
      items={props.items.map((item) => ({ value: item.id, label: item.label }))}
      value={props.value}
      onValueChange={props.onValueChange}
      accessibilityLabel={props.accessibilityLabel}
      className={props.className}
    />
  );
}
