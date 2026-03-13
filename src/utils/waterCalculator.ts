/**
 * Calculates daily water intake goal based on Brazilian health guidelines.
 * - Age 0-12: weight × 50ml
 * - Age 13-55: weight × 35ml
 * - Age 56-65: weight × 30ml
 * - Age 66+: weight × 25ml
 */
export function calculateWaterGoal(age: number, weight: number): number {
  if (age <= 12) {
    return Math.round(weight * 50)
  } else if (age <= 55) {
    return Math.round(weight * 35)
  } else if (age <= 65) {
    return Math.round(weight * 30)
  } else {
    return Math.round(weight * 25)
  }
}

/**
 * Formats a milliliter value for display.
 * Values >= 1000ml are shown in liters with 1 decimal place.
 */
export function formatMl(ml: number): string {
  if (ml >= 1000) {
    return `${(ml / 1000).toFixed(1).replace('.', ',')}L`
  }
  return `${ml}ml`
}

/**
 * Returns today's date in YYYY-MM-DD format.
 */
export function getTodayDate(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Formats a YYYY-MM-DD date string for display in Brazilian Portuguese.
 */
export function formatDateBR(dateStr: string): string {
  // Parse as local date to avoid timezone issues
  const [year, month, day] = dateStr.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

/**
 * Formats an ISO date string for display in Brazilian Portuguese.
 */
export function formatISODateBR(isoStr: string): string {
  const date = new Date(isoStr)
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Calculates the percentage of water consumed relative to the goal.
 */
export function getConsumptionPercentage(consumed: number, goal: number): number {
  if (goal <= 0) return 0
  return Math.min(Math.round((consumed / goal) * 100), 100)
}

/**
 * Generates a unique ID for history entries.
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}
