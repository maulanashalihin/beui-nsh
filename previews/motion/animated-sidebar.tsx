import { Text, View } from "nsh";
import { AnimatedSidebar } from "../../components/motion/animated-sidebar";

export function Demo() {
  return (
    <AnimatedSidebar
      header={<Text class="text-sm font-semibold text-foreground">beUI</Text>}
      items={[
        { id: "home", glyph: "⌂", label: "Home" },
        { id: "components", glyph: "▦", label: "Components", badge: "61" },
        { id: "agents", glyph: "✦", label: "AI Agents" },
        { id: "settings", glyph: "⚙", label: "Settings" },
      ]}
      footer={<Text class="text-xs text-muted-foreground">Ada · Pro</Text>}
    />
  );
}
