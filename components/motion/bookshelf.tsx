import { createMotion, effect, LayoutAnimation, Text, View } from "nsh";
import { controlled } from "../../lib/controlled";
import { cn } from "../../lib/utils";

export interface Book {
  id: string;
  title: string;
  author?: string;
  /** Spine color (CSS). */
  color: string;
  height?: number;
}

export interface BookshelfProps {
  books: Book[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
  /** Shelf height. Default: 190 */
  height?: number;
  className?: string;
}

function BookSpine(props: { book: Book; selected: boolean; onPress: () => void }) {
  const motion = createMotion();
  let was = false;
  effect(() => {
    const now = props.selected;
    if (now && !was) {
      void motion.play({
        duration: 520,
        keyframes: { rotateY: [0, -38, 0], translateY: [0, -18, -10] },
      });
    }
    was = now;
  });
  const book = props.book;
  return (
    <View
      role="button"
      accessibilityLabel={`${book.title}${book.author ? ` by ${book.author}` : ""}`}
      onPress={props.onPress}
      style={{
        backgroundColor: book.color,
        height: book.height ?? 150,
        transform: [{ perspective: 700 }, ...motion.transform],
      }}
      class={cn(
        "w-11 cursor-pointer items-center justify-center rounded-sm shadow-sm",
        props.selected ? "ring-2 ring-foreground/40" : undefined,
      )}
    >
      <Text
        class="text-[11px] font-medium whitespace-nowrap text-white"
        style={{ transform: [{ rotate: "-90deg" }] }}
      >
        {book.title}
      </Text>
    </View>
  );
}

/**
 * be-ui's Bookshelf on NSH: a shelf of spines; pressing one pulls it out
 * with a 3D turn (rotateY motion) while its neighbors make room (layout
 * animation), and its details settle beneath the shelf.
 */
export function Bookshelf(props: BookshelfProps) {
  const state = controlled<string | null>(() => props.value, props.defaultValue ?? null, props.onValueChange);
  const selectedBook = () => props.books.find((b) => b.id === state.get()) ?? null;
  const press = (id: string) => {
    LayoutAnimation.configureNext({ duration: 380, update: { type: "spring", stiffness: 340, damping: 30 } });
    state.set(state.get() === id ? null : id);
  };
  return (
    <View class={cn("w-full gap-3", props.className)}>
      <View class="flex-row items-end justify-center gap-2 px-2">
        <Each of={props.books} key={(book) => book.id}>
          {(book) => (
            <BookSpine book={book()} selected={state.get() === book().id} onPress={() => press(book().id)} />
          )}
        </Each>
      </View>
      <View class="h-2 rounded-full bg-border" />
      <View style={{ minHeight: 54 }}>
        <If when={selectedBook() !== null}>
          <View class="items-center gap-0.5">
            <Text class="text-sm font-medium text-foreground">{selectedBook()?.title}</Text>
            {selectedBook()?.author ? (
              <Text class="text-xs text-muted-foreground">{selectedBook()?.author}</Text>
            ) : null}
          </View>
        </If>
      </View>
    </View>
  );
}
