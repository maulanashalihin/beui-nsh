import { AvatarGroup } from "../../components/motion/avatar-group";

export function Demo() {
  return (
    <AvatarGroup
      limit={3}
      people={[
        { name: "Ada Lovelace" },
        { name: "Grace Hopper" },
        { name: "Alan Turing" },
        { name: "Margaret Hamilton" },
        { name: "Katherine Johnson" },
        { name: "Radia Perlman" },
      ]}
    />
  );
}
