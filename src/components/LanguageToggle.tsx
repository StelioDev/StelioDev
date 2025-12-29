import { clsx } from 'clsx'
import { useI18n } from '../i18n/I18nProvider'

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n()

  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-xs text-white/60 sm:inline">{t('lang.label')}</span>
      <div className="inline-flex rounded-xl bg-white/10 p-1 ring-1 ring-white/15">
        <button
          type="button"
          onClick={() => setLang('sq')}
          className={clsx(
            'rounded-lg px-3 py-1 text-xs font-semibold transition',
            lang === 'sq' ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white',
          )}
          aria-pressed={lang === 'sq'}
        >
          SQ
        </button>
        <button
          type="button"
          onClick={() => setLang('en')}
          className={clsx(
            'rounded-lg px-3 py-1 text-xs font-semibold transition',
            lang === 'en' ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white',
          )}
          aria-pressed={lang === 'en'}
        >
          EN
        </button>
      </div>
    </div>
  )
}

