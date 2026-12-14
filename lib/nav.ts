import { createNavStack } from "nsh/base";

/** The template's routes: catalog home, a category, one component's page. */
export type Route =
  | { name: "home" }
  | { name: "category"; category: string }
  | { name: "component"; slug: string };

export const nav = createNavStack<Route>([{ name: "home" }]);
