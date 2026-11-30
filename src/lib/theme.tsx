import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

/**
 * The GridCN ships six token sets on one component tree. The site uses that as
 * a live design-system switch: every component reads the same `--primary`,
 * `--border` and `--glow`, so changing one attribute changes the whole site.
 *
 * The default is Tron (cyan) — the lab's screenshots are a dark terminal, and
 * the cyan reads on all of them. The other five are the proof that the
 * components are token-driven rather than baked.
 */
export const THEMES = ['tron', 'ares', 'clu', 'athena', 'aphrodite', 'poseidon'] as const
export type Theme = (typeof THEMES)[number]

export const THEME_LABEL: Record<Theme, string> = {
  tron: 'Tron',
  ares: 'Ares',
  clu: 'Clu',
  athena: 'Athena',
  aphrodite: 'Aphrodite',
  poseidon: 'Poseidon',
}

const STORAGE_KEY = 'le.zz.theme'

type ThemeContextValue = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue>({ theme: 'tron', setTheme: () => {} })

function initial(): Theme {
  if (typeof window === 'undefined') return 'tron'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return THEMES.includes(stored as Theme) ? (stored as Theme) : 'tron'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('tron')

  useEffect(() => {
    setTheme(initial())
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
