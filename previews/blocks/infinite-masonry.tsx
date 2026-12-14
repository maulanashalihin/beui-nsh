import { signal, Text, View } from "nsh";
import { InfiniteMasonry, type MasonryItem } from "../../components/blocks/infinite-masonry";

const COLORS = ["#17a8c2", "#2fae6e", "#d9a521", "#d8453d", "#262626", "#767676"];

interface CardItem extends MasonryItem {
  label: string;
  color: string;
}

const page = (n: number): CardItem[] =>
  Array.from({ length: 6 }, (_, i) => ({
    id: `item-${n}-${i}`,
    label: `Card ${n * 6 + i + 1}`,
    color: COLORS[(n * 6 + i) % COLORS.length],
    height: 110 + ((n * 6 + i) % 4) * 38,
  }));

export function Demo() {
  const items = signal<CardItem[]>(page(0));
  const loading = signal(false);
  const pages = signal(0);
  const loadMore = () => {
    if (loading()) return;
    loading.set(true);
    setTimeout(() => {
      const next = pages() + 1;
      pages.set(next);
      items.update((list) => [...list, ...page(next)]);
      loading.set(false);
    }, 700);
  };
  return (
    <View class="w-full max-w-96">
      <InfiniteMasonry
        items={items()}
        loading={loading()}
        hasMore={pages() < 3}
        onLoadMore={loadMore}
        renderItem={(item) => (
          <View style={{ backgroundColor: item.color, height: item.height }} class="items-center justify-center rounded-2xl">
            <Text class="text-sm font-medium text-white">{item.label}</Text>
          </View>
        )}
      />
    </View>
  );
}
