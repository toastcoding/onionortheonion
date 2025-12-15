export type OnionStage = 1 | 2 | 3 | 4;

export function getOnionStage(score: number): OnionStage {
  if (score >= 120) return 4;
  if (score >= 80) return 3;
  if (score >= 40) return 2;
  return 1;
}
