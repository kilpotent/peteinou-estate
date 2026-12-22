/** Μηνιαία δόση τοκοχρεολυτικού δανείου (σταθερό επιτόκιο, ισόποσες δόσεις) */
export function monthlyPayment(principal: number, ratePct: number, years: number): number {
  const n = years * 12
  if (!n) return 0
  const r = ratePct / 100 / 12
  return r ? (principal * r) / (1 - Math.pow(1 + r, -n)) : principal / n
}
