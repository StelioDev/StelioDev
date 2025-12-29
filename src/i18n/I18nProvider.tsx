import React, { useEffect, useMemo, useState } from 'react'
import { getTranslation, type Language } from './translations'
import { getInitialLang, I18nContext, STORAGE_KEY, type I18nContextValue } from './context'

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

