import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const KEY = 'closet-theme'

function read(): Theme {
  try {
    return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function applyStoredTheme() {
  document.documentElement.dataset.theme = read()
}

export function useTheme(): [Theme, (t: Theme) => void] {
  const [theme, setTheme] = useState<Theme>(read)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      // Private mode: the choice just won't be remembered.
    }
  }, [theme])
  return [theme, setTheme]
}
