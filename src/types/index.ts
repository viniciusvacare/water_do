export interface Calculation {
  id: string
  age: number
  weight: number
  goal: number
  date: string // ISO string
}

export interface TodayTracking {
  date: string // YYYY-MM-DD format
  goal: number
  consumed: number
}
