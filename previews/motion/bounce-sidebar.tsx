import { BounceSidebar } from "../../components/motion/bounce-sidebar";

export function Demo() {
  return (
    <BounceSidebar
      items={[
        { id: "home", glyph: "⌂", label: "Home" },
        { id: "search", glyph: "⌕", label: "Search" },
        { id: "liked", glyph: "♥", label: "Liked" },
        { id: "settings", glyph: "⚙", label: "Settings" },
      ]}
    />
  );
}
