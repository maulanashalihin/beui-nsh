import { ActionSwap } from "../../components/motion/action-swap";

export function Demo() {
  return (
    <ActionSwap
      animation="roll"
      items={[
        { label: "Add to cart", icon: "🛒" },
        { label: "Buy now", icon: "⚡" },
        { label: "Preorder", icon: "◷" },
      ]}
    />
  );
}
