export function price(side: number) {
  if (!Number.isInteger(side) || side < 10 || side > 90) return null
  return 12 + 4 * side * 0.5
}
