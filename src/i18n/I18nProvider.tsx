import React, { createContext, useEffect, useMemo, useState } from 'react'
import { getTranslation, type Language } from './translations'

type I18nContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  t: (keyPath: string) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

const STORAGE_KEY = 'albcon.lang'

function getInitialLang(): Language {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'sq' || saved === 'en') return saved
  const nav = (navigator.language || '').toLowerCase()
  // Albanian locales usually start with "sq"
  if (nav.startsWith('sq')) return 'sq'
  return 'sq'
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    // localStorage is available in the browser only
    try {
      return getInitialLang()
    } catch {
      return 'sq'
    }
  })

  const setLang = (next: Language) => setLangState(next)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore
    }
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      t: (keyPath: string) => getTranslation(lang, keyPath),
    }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const ctx = React.useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return ctx
}

