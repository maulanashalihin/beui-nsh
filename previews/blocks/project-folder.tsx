import { View } from "nsh";
import { ProjectFolder } from "../../components/blocks/project-folder";

export function Demo() {
  return (
    <View class="w-full max-w-80 pt-2">
      <ProjectFolder
        title="Website"
        description="Landing, docs and the component gallery."
        count={24}
        previews={[
          { id: "1", label: "Hero", color: "#17a8c2" },
          { id: "2", label: "Cards", color: "#2fae6e" },
          { id: "3", label: "Charts", color: "#d9a521" },
        ]}
      />
    </View>
  );
}
