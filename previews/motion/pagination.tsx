import { signal } from "nsh";
import { Pagination } from "../../components/motion/pagination";

export function Demo() {
  const page = signal(2);
  const compact = signal(3);
  return (
    <>
      <Pagination page={page()} totalPages={9} onChange={(p) => page.set(p)} />
      <Pagination page={compact()} totalPages={12} compact onChange={(p) => compact.set(p)} />
    </>
  );
}
