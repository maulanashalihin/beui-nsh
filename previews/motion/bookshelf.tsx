import { View } from "nsh";
import { Bookshelf } from "../../components/motion/bookshelf";

export function Demo() {
  return (
    <View class="w-full max-w-96">
      <Bookshelf
        height={170}
        books={[
          { id: "1", title: "Signals", author: "A. Computable", color: "#17a8c2", height: 150 },
          { id: "2", title: "Spring Physics", author: "B. Damped", color: "#2fae6e", height: 165 },
          { id: "3", title: "Layout", author: "C. Flexrow", color: "#d9a521", height: 140 },
          { id: "4", title: "Native Views", author: "D. Platform", color: "#d8453d", height: 158 },
        ]}
      />
    </View>
  );
}
