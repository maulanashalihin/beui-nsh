import { View } from "nsh";
import { Dock } from "../../components/motion/dock";

export function Demo() {
  return (
    <View class="items-center pt-10">
      <Dock
        items={[
          { id: "home", glyph: "⌂", label: "Home" },
          { id: "search", glyph: "⌕", label: "Search" },
          { id: "liked", glyph: "♥", label: "Liked" },
          { id: "mail", glyph: "✉", label: "Mail" },
          { id: "settings", glyph: "⚙", label: "Settings" },
        ]}
      />
    </View>
  );
}
