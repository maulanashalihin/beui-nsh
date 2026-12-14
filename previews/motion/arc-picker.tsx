import { ArcPicker } from "../../components/motion/arc-picker";

export function Demo() {
  return (
    <ArcPicker
      options={[
        { id: "xs", label: "XS", glyph: "·" },
        { id: "sm", label: "SM", glyph: "○" },
        { id: "md", label: "MD", glyph: "●" },
        { id: "lg", label: "LG", glyph: "◉" },
        { id: "xl", label: "XL", glyph: "⬤" },
      ]}
    />
  );
}
