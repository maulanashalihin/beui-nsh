/** Join class strings. NSH resolves conflicts itself (later classes win),
 * so there is no tailwind-merge to do. */
export const cn = (...parts: (string | false | undefined)[]): string =>
  parts.filter(Boolean).join(" ");
