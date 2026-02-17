export function linspace(min: number, max: number, n: number): number[] {
  if (n === 1) return [min]; // edge case
  const step = (max - min) / (n - 1);
  return Array.from({ length: n }, (_, i) => min + i * step);
}
