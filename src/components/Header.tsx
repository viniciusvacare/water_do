interface HeaderProps {
  darkMode: boolean
  onToggle: () => void
}

export default function Header({ darkMode, onToggle }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo + Title */}
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0">
            <svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M18 4C18 4 8 14.5 8 22C8 27.5228 12.4772 32 18 32C23.5228 32 28 27.5228 28 22C28 14.5 18 4Z"
                fill="white"
                fillOpacity="0.9"
              />
              <path
                d="M18 8C18 8 10 16.5 10 22C10 26.4183 13.5817 30 18 30C22.4183 30 26 26.4183 26 22C26 16.5 18 8Z"
                fill="white"
                fillOpacity="0.3"
              />
              <ellipse
                cx="14"
                cy="20"
                rx="2"
                ry="3.5"
                fill="white"
                fillOpacity="0.6"
                transform="rotate(-20 14 20)"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">WaterDo</h1>
            <p className="text-blue-100 text-xs font-medium hidden sm:block">
              Sua hidratação sob controle 😎
            </p>
          </div>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={onToggle}
          aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
          className="p-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 active:scale-95"
        >
          {darkMode ? (
            // Sun icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
          ) : (
            // Moon icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}
