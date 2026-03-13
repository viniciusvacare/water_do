'use client'

import { useState, useEffect, FormEvent } from 'react'
import Header from '@/components/Header'
import CalculatorForm from '@/components/CalculatorForm'
import WaterTracker from '@/components/WaterTracker'
import HistoryList from '@/components/HistoryList'
import { Calculation, TodayTracking } from '@/types'
import {
  calculateWaterGoal,
  generateId,
  getTodayDate,
} from '@/utils/waterCalculator'

const STORAGE_KEYS = {
  THEME: 'waterdo-theme',
  CALCULATIONS: 'waterdo-calculations',
  TRACKING: 'waterdo-tracking',
}

const MAX_HISTORY = 10

export default function Home() {
  const [darkMode, setDarkMode] = useState(false)
  const [calculations, setCalculations] = useState<Calculation[]>([])
  const [todayTracking, setTodayTracking] = useState<TodayTracking | null>(null)
  const [age, setAge] = useState('')
  const [weight, setWeight] = useState('')
  const [mounted, setMounted] = useState(false)
  const [notification, setNotification] = useState<string | null>(null)

  // Load all data from localStorage on mount
  useEffect(() => {
    setMounted(true)

    // Read dark mode from DOM (already set by the inline script in layout)
    const isDark = document.documentElement.classList.contains('dark')
    setDarkMode(isDark)

    // Load calculations
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CALCULATIONS)
      if (stored) {
        setCalculations(JSON.parse(stored))
      }
    } catch {
      // ignore parse errors
    }

    // Load today's tracking
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.TRACKING)
      if (stored) {
        const tracking: TodayTracking = JSON.parse(stored)
        // Only restore if it's from today
        if (tracking.date === getTodayDate()) {
          setTodayTracking(tracking)
        } else {
          // Clear stale tracking from a previous day
          localStorage.removeItem(STORAGE_KEYS.TRACKING)
        }
      }
    } catch {
      // ignore parse errors
    }
  }, [])

  // Sync darkMode to DOM and localStorage whenever it changes
  useEffect(() => {
    if (!mounted) return
    if (darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem(STORAGE_KEYS.THEME, 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem(STORAGE_KEYS.THEME, 'light')
    }
  }, [darkMode, mounted])

  // Persist calculations to localStorage
  useEffect(() => {
    if (!mounted) return
    localStorage.setItem(STORAGE_KEYS.CALCULATIONS, JSON.stringify(calculations))
  }, [calculations, mounted])

  // Persist tracking to localStorage
  useEffect(() => {
    if (!mounted) return
    if (todayTracking) {
      localStorage.setItem(STORAGE_KEYS.TRACKING, JSON.stringify(todayTracking))
    } else {
      localStorage.removeItem(STORAGE_KEYS.TRACKING)
    }
  }, [todayTracking, mounted])

  // Show a temporary notification
  const showNotification = (message: string) => {
    setNotification(message)
    setTimeout(() => setNotification(null), 2500)
  }

  // Toggle dark mode
  const handleToggleDarkMode = () => {
    setDarkMode((prev) => !prev)
  }

  // Calculate water goal
  const handleCalculate = (e: FormEvent) => {
    e.preventDefault()

    const ageNum = parseInt(age, 10)
    const weightNum = parseFloat(weight)

    if (isNaN(ageNum) || ageNum < 0 || ageNum > 120) {
      showNotification('Por favor, insira uma idade válida (0–120 anos).')
      return
    }
    if (isNaN(weightNum) || weightNum <= 0 || weightNum > 500) {
      showNotification('Por favor, insira um peso válido.')
      return
    }

    const goal = calculateWaterGoal(ageNum, weightNum)

    const newCalc: Calculation = {
      id: generateId(),
      age: ageNum,
      weight: weightNum,
      goal,
      date: new Date().toISOString(),
    }

    // Add to history (max 10 entries)
    setCalculations((prev) => [newCalc, ...prev].slice(0, MAX_HISTORY))

    // Set or update today's tracking with new goal
    setTodayTracking((prev) => ({
      date: getTodayDate(),
      goal,
      consumed: prev?.date === getTodayDate() ? prev.consumed : 0,
    }))

    showNotification(`Meta calculada: ${goal}ml por dia!`)
  }

  // Add water consumption
  const handleAddWater = (ml: number) => {
    if (!todayTracking) return
    setTodayTracking((prev) => {
      if (!prev) return prev
      const newConsumed = prev.consumed + ml
      return { ...prev, consumed: newConsumed }
    })
    showNotification(`+${ml}ml adicionado!`)
  }

  // Reset today's consumption (keep goal)
  const handleResetDay = () => {
    if (!todayTracking) return
    if (window.confirm('Tem certeza que deseja resetar o consumo de hoje?')) {
      setTodayTracking((prev) => {
        if (!prev) return prev
        return { ...prev, consumed: 0 }
      })
      showNotification('Consumo de hoje resetado.')
    }
  }

  // Delete a history entry
  const handleDeleteHistory = (id: string) => {
    setCalculations((prev) => prev.filter((c) => c.id !== id))
  }

  // Use a goal from history
  const handleUseHistoryGoal = (calc: Calculation) => {
    setTodayTracking((prev) => ({
      date: getTodayDate(),
      goal: calc.goal,
      consumed: prev?.date === getTodayDate() ? prev.consumed : 0,
    }))
    showNotification(`Meta de ${calc.goal}ml aplicada para hoje!`)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header darkMode={darkMode} onToggle={handleToggleDarkMode} />

      {/* Notification toast */}
      <div
        aria-live="polite"
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
      >
        {notification && (
          <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-5 py-2.5 rounded-xl shadow-xl text-sm font-medium animate-fade-in-down">
            {notification}
          </div>
        )}
      </div>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Current goal banner (shown when tracking is active) */}
        {todayTracking && (
          <div className="mb-6 p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 dark:from-blue-900/30 dark:to-cyan-900/30 border border-blue-200 dark:border-blue-800/40 rounded-2xl flex flex-col sm:flex-row sm:items-center gap-2">
            <div className="flex items-center gap-2 flex-1">
              <span className="text-blue-500 dark:text-blue-400 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
              </span>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                <span className="font-semibold">{todayTracking.consumed}ml</span>
                <span className="text-blue-500 dark:text-blue-400"> de </span>
                <span className="font-semibold">{todayTracking.goal}ml</span>
                <span className="text-blue-500 dark:text-blue-400"> consumidos hoje</span>
              </p>
            </div>
          </div>
        )}

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Calculator Form */}
          <CalculatorForm
            age={age}
            weight={weight}
            onAgeChange={setAge}
            onWeightChange={setWeight}
            onCalculate={handleCalculate}
          />

          {/* Water Tracker */}
          <WaterTracker
            tracking={todayTracking}
            onAddWater={handleAddWater}
            onReset={handleResetDay}
          />
        </div>

        {/* History List - full width */}
        <HistoryList
          calculations={calculations}
          onUseGoal={handleUseHistoryGoal}
          onDelete={handleDeleteHistory}
        />

        {/* Footer */}
        <footer className="mt-8 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600">
            WaterDo &mdash; Dados armazenados localmente no seu dispositivo.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-600 mt-0.5">
            Fórmula baseada nas diretrizes de hidratação brasileiras.
          </p>
        </footer>
      </main>

      <style jsx global>{`
        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}
