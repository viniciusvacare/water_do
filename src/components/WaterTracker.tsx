'use client'

import { useState, FormEvent } from 'react'
import { TodayTracking } from '@/types'
import { formatDateBR, getConsumptionPercentage, getTodayDate } from '@/utils/waterCalculator'

interface WaterTrackerProps {
  tracking: TodayTracking | null
  onAddWater: (ml: number) => void
  onReset: () => void
}

const QUICK_ADD_OPTIONS = [200, 300, 500, 1000]

// Circle dimensions
const RADIUS = 54
const STROKE_WIDTH = 10
const CIRCUMFERENCE = 2 * Math.PI * RADIUS // ≈ 339.29

export default function WaterTracker({ tracking, onAddWater, onReset }: WaterTrackerProps) {
  const [customAmount, setCustomAmount] = useState('')

  const handleCustomAdd = (e: FormEvent) => {
    e.preventDefault()
    const amount = parseInt(customAmount, 10)
    if (!isNaN(amount) && amount > 0) {
      onAddWater(amount)
      setCustomAmount('')
    }
  }

  const todayFormatted = formatDateBR(getTodayDate())
  const percentage = tracking ? getConsumptionPercentage(tracking.consumed, tracking.goal) : 0
  const strokeDashoffset = CIRCUMFERENCE - (percentage / 100) * CIRCUMFERENCE

  // Color based on percentage
  const getProgressColor = () => {
    if (percentage >= 100) return '#10b981' // green-500
    if (percentage >= 75) return '#3b82f6'  // blue-500
    if (percentage >= 50) return '#3b82f6'  // blue-500
    return '#3b82f6'                         // blue-500
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/40 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-cyan-600 dark:text-cyan-400"
              aria-hidden="true"
            >
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Ingestão de Hoje</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">{todayFormatted}</p>
          </div>
        </div>
      </div>

      {/* No tracking state */}
      {!tracking && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 4C18 4 8 14.5 8 22C8 27.5228 12.4772 32 18 32C23.5228 32 28 27.5228 28 22C28 14.5 18 4Z"
                fill="#94a3b8"
              />
            </svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
            Calcule sua meta para começar a registrar
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">
            Preencha o formulário ao lado e clique em &quot;Calcular&quot;
          </p>
        </div>
      )}

      {/* Tracking state */}
      {tracking && (
        <>
          {/* Circular Progress */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative">
              <svg
                width={RADIUS * 2 + STROKE_WIDTH * 2}
                height={RADIUS * 2 + STROKE_WIDTH * 2}
                viewBox={`0 0 ${RADIUS * 2 + STROKE_WIDTH * 2} ${RADIUS * 2 + STROKE_WIDTH * 2}`}
                className="transform -rotate-90"
                aria-hidden="true"
              >
                {/* Background circle */}
                <circle
                  cx={RADIUS + STROKE_WIDTH}
                  cy={RADIUS + STROKE_WIDTH}
                  r={RADIUS}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={STROKE_WIDTH}
                  className="text-gray-200 dark:text-gray-700"
                />
                {/* Progress circle */}
                <circle
                  cx={RADIUS + STROKE_WIDTH}
                  cy={RADIUS + STROKE_WIDTH}
                  r={RADIUS}
                  fill="none"
                  stroke={getProgressColor()}
                  strokeWidth={STROKE_WIDTH}
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 0.5s ease-in-out, stroke 0.5s ease-in-out' }}
                />
              </svg>

              {/* Center text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold text-gray-800 dark:text-white leading-tight">
                  {tracking.consumed}
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">ml</span>
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 leading-tight">
                  de {tracking.goal}ml
                </span>
              </div>
            </div>

            {/* Percentage label */}
            <div className="mt-3 text-center">
              {percentage >= 100 ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 rounded-full text-sm font-semibold">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Meta atingida!
                </span>
              ) : (
                <span className="text-blue-600 dark:text-blue-400 font-semibold text-lg">
                  {percentage}%
                </span>
              )}
              {percentage < 100 && (
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                  Faltam {tracking.goal - tracking.consumed}ml para a meta
                </p>
              )}
            </div>
          </div>

          {/* Quick add buttons */}
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
              Adicionar rapidamente
            </p>
            <div className="grid grid-cols-4 gap-2">
              {QUICK_ADD_OPTIONS.map((amount) => (
                <button
                  key={amount}
                  onClick={() => onAddWater(amount)}
                  className="py-2.5 px-1 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-xl text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 dark:focus:ring-offset-gray-800 active:scale-95 border border-blue-100 dark:border-blue-800/40"
                >
                  +{amount}ml
                </button>
              ))}
            </div>
          </div>

          {/* Custom amount */}
          <form onSubmit={handleCustomAdd} className="mb-4">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
              Quantidade personalizada
            </p>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="number"
                  min="1"
                  max="5000"
                  step="1"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Ex: 250"
                  className="w-full px-4 py-2.5 pr-10 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 dark:text-gray-500 pointer-events-none">
                  ml
                </span>
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 dark:focus:ring-offset-gray-800 active:scale-95 text-sm whitespace-nowrap"
              >
                Adicionar
              </button>
            </div>
          </form>

          {/* Reset day */}
          <div className="pt-3 border-t border-gray-100 dark:border-gray-700 text-center">
            <button
              onClick={onReset}
              className="text-xs text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-colors duration-200 underline underline-offset-2"
            >
              Resetar dia
            </button>
          </div>
        </>
      )}
    </div>
  )
}
