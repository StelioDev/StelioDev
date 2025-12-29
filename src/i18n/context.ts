import { createContext } from 'react'
import type { Language } from './translations'

export type I18nContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  t: (keyPath: string) => string
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export const STORAGE_KEY = 'albcon.lang'

export function getInitialLang(): Language {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'sq' || saved === 'en') return saved
  const nav = (navigator.language || '').toLowerCase()
  // Albanian locales usually start with "sq"
  if (nav.startsWith('sq')) return 'sq'
  return 'sq'
}

