/** API bazen null/undefined/string döndürür; UI'da güvenli sayı. */
export function toFiniteNumber(value: unknown, fallback = 0): number {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

export function formatTry(value: unknown) {
  const n = toFiniteNumber(value, 0)
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(n)
}

export function formatNumber(value: unknown, maxFractionDigits = 2) {
  const n = toFiniteNumber(value, 0)
  return new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: maxFractionDigits,
  }).format(n)
}

/** Porsiyon fiyatı (null gelirse 0.00 gösterir) */
export function formatPerServingLine(value: unknown) {
  return `${toFiniteNumber(value, 0).toFixed(2)} / porsiyon`
}

