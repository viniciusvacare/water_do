import { FormEvent } from 'react'

interface CalculatorFormProps {
  age: string
  weight: string
  onAgeChange: (value: string) => void
  onWeightChange: (value: string) => void
  onCalculate: (e: FormEvent) => void
}

export default function CalculatorForm({
  age,
  weight,
  onAgeChange,
  onWeightChange,
  onCalculate,
}: CalculatorFormProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 transition-colors duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-xl flex items-center justify-center flex-shrink-0">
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
            className="text-blue-600 dark:text-blue-400"
            aria-hidden="true"
          >
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Calcular Meta Diária
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Baseado nas diretrizes brasileiras de saúde
          </p>
        </div>
      </div>

      <form onSubmit={onCalculate} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          {/* Age input */}
          <div>
            <label
              htmlFor="age"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
            >
              Idade
            </label>
            <div className="relative">
              <input
                id="age"
                type="number"
                min="0"
                max="120"
                step="1"
                value={age}
                onChange={(e) => onAgeChange(e.target.value)}
                placeholder="Ex: 30"
                required
                className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 dark:text-gray-500 font-medium pointer-events-none">
                anos
              </span>
            </div>
          </div>

          {/* Weight input */}
          <div>
            <label
              htmlFor="weight"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
            >
              Peso
            </label>
            <div className="relative">
              <input
                id="weight"
                type="number"
                min="1"
                max="500"
                step="0.1"
                value={weight}
                onChange={(e) => onWeightChange(e.target.value)}
                placeholder="Ex: 70"
                required
                className="w-full px-4 py-3 pr-8 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 dark:text-gray-500 font-medium pointer-events-none">
                kg
              </span>
            </div>
          </div>
        </div>

        {/* Formula hint */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3 mb-5 border border-blue-100 dark:border-blue-800/40">
          <p className="text-xs text-blue-700 dark:text-blue-300 font-medium mb-1">
            Fórmula utilizada:
          </p>
          <ul className="text-xs text-blue-600 dark:text-blue-400 space-y-0.5">
            <li>0–12 anos: peso × 50ml</li>
            <li>13–55 anos: peso × 35ml</li>
            <li>56–65 anos: peso × 30ml</li>
            <li>66+ anos: peso × 25ml</li>
          </ul>
        </div>

        <button
          type="submit"
          className="w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 active:scale-[0.98] text-sm"
        >
          Calcular minha meta
        </button>
      </form>
    </div>
  )
}
