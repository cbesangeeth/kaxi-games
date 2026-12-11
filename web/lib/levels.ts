import type { Game } from "@/content/games";

export const LEVELS = 5;

export function levelInfo(game: Game, level: number): string {
  if (game.kind === "match") return `${Math.min(2 + level, game.pairs.length)} pairs`;
  if (game.kind === "memory") return `${Math.min(2 + level, game.pairs.length) * 2} cards`;
  const buckets = Math.min(level <= 2 ? 2 : 3, game.buckets.length);
  return `${buckets} baskets`;
}

export const pairsFor = (game: { pairs: unknown[] }, level: number) =>
  Math.min(2 + level, game.pairs.length);

export function sortSpec(game: { buckets: { items: unknown[] }[] }, level: number) {
  const nb = Math.min(level <= 2 ? 2 : 3, game.buckets.length);
  const total = 4 + level * 2;
  return { buckets: nb, perBucket: Math.max(2, Math.ceil(total / nb)) };
}

export function gradeLabel(g: number) {
  return g === 0 ? "KG (age 5)" : `Grade ${g}`;
}

// A higher grade than the game's starting grade unlocks a few levels up front.
export function startLevel(game: Game, grade: number) {
  return Math.min(3, 1 + Math.max(0, grade - game.gradeFrom));
}
