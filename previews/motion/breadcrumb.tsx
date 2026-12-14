import { Breadcrumb } from "../../components/motion/breadcrumb";

export function Demo() {
  return (
    <Breadcrumb
      items={[
        { label: "Home" },
        { label: "Docs" },
        { label: "Components" },
        { label: "Button" },
      ]}
    />
  );
}
