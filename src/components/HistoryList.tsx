import { Calculation } from '@/types'
import { formatISODateBR } from '@/utils/waterCalculator'

interface HistoryListProps {
  calculations: Calculation[]
  onUseGoal: (calc: Calculation) => void
  onDelete: (id: string) => void
}

export default function HistoryList({ calculations, onUseGoal, onDelete }: HistoryListProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/40 rounded-xl flex items-center justify-center flex-shrink-0">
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
            className="text-purple-600 dark:text-purple-400"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M12 7v5l4 2" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Histórico de Cálculos
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {calculations.length > 0
              ? `${calculations.length} cálculo${calculations.length !== 1 ? 's' : ''} salvo${calculations.length !== 1 ? 's' : ''}`
              : 'Nenhum cálculo ainda'}
          </p>
        </div>
      </div>

      {/* Empty state */}
      {calculations.length === 0 && (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gray-400 dark:text-gray-500"
              aria-hidden="true"
            >
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <line x1="10" y1="9" x2="8" y2="9" />
            </svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
            Nenhum cálculo realizado ainda
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">
            Seus cálculos aparecerão aqui
          </p>
        </div>
      )}

      {/* History list */}
      {calculations.length > 0 && (
        <ul className="space-y-3">
          {calculations.map((calc, index) => (
            <li
              key={calc.id}
              className="group relative flex flex-col sm:flex-row sm:items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 hover:bg-blue-50/50 dark:hover:bg-gray-700 rounded-xl border border-gray-100 dark:border-gray-600/50 transition-all duration-200"
            >
              {/* Index badge */}
              <div className="flex-shrink-0 hidden sm:flex">
                <span className="w-7 h-7 rounded-full bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400 text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                  <span className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                    {formatISODateBR(calc.date)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    <span className="font-medium">{calc.age}</span>
                    <span className="text-gray-400 dark:text-gray-500 text-xs"> anos</span>
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    <span className="font-medium">{calc.weight}</span>
                    <span className="text-gray-400 dark:text-gray-500 text-xs"> kg</span>
                  </span>
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                    {calc.goal}ml
                    <span className="text-gray-400 dark:text-gray-500 text-xs font-normal"> /dia</span>
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => onUseGoal(calc)}
                  className="px-3 py-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 dark:focus:ring-offset-gray-800 whitespace-nowrap active:scale-95"
                >
                  Usar meta
                </button>
                <button
                  onClick={() => onDelete(calc.id)}
                  aria-label="Excluir cálculo"
                  className="w-7 h-7 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 dark:focus:ring-offset-gray-800 active:scale-95"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Note about limit */}
      {calculations.length > 0 && (
        <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-4">
          Exibindo os últimos 10 cálculos
        </p>
      )}
    </div>
  )
}
