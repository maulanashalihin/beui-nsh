import { View } from "nsh";
import { ImageViewer } from "../../components/motion/image-viewer";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <ImageViewer
        height={220}
        images={[
          { src: "https://picsum.photos/seed/nsh1/800/500", alt: "Seed photo one" },
          { src: "https://picsum.photos/seed/nsh2/800/500", alt: "Seed photo two" },
          { src: "https://picsum.photos/seed/nsh3/800/500", alt: "Seed photo three" },
        ]}
      />
    </View>
  );
}
