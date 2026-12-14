/** Shared casino formatting (be-ui game-parts' helpers). */
export const floor2 = (n: number): number => Math.floor(n * 100) / 100;

export const formatMultiplier = (m: number): string => `${floor2(m).toFixed(2)}×`;

export const formatAmount = (n: number, currency = "$"): string =>
  `${currency}${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
