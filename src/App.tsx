import { useEffect, useMemo, useState } from 'react'
import { clsx } from 'clsx'
import { LanguageToggle } from './components/LanguageToggle'
import { useI18n } from './i18n/I18nProvider'

type ContactForm = {
  name: string
  email: string
  phone: string
  message: string
}

function buildMailto(to: string, subject: string, body: string) {
  const q = new URLSearchParams({ subject, body })
  return `mailto:${to}?${q.toString()}`
}

function App() {
  const { t } = useI18n()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  // Replace with Albcon real contact info when available
  const contact = useMemo(
    () => ({
      phone: '+355 00 000 000',
      email: 'info@albcon-group.com',
    }),
    [],
  )

  const nav = useMemo(
    () => [
      { href: '#services', label: t('nav.services') },
      { href: '#projects', label: t('nav.projects') },
      { href: '#about', label: t('nav.about') },
      { href: '#contact', label: t('nav.contact') },
    ],
    [t],
  )

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const mailtoHref = useMemo(() => {
    const subject = `ALBCON GROUP - ${t('nav.contact')}`
    const body = [
      `Name/Emri: ${form.name}`,
      `Email: ${form.email}`,
      `Phone/Telefoni: ${form.phone}`,
      '',
      form.message,
    ].join('\n')
    return buildMailto(contact.email, subject, body)
  }, [contact.email, form.email, form.message, form.name, form.phone, t])

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-accent-500 text-sm font-black text-white">
              A
            </div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-wide">{t('brand.name')}</div>
              <div className="text-[11px] text-white/60">{t('brand.tagline')}</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-semibold text-white/80 hover:text-white"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageToggle />
            <a className="hidden btn-secondary sm:inline-flex" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
              {t('hero.ctaSecondary')}
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 md:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              <span className="text-lg leading-none">{mobileOpen ? '×' : '≡'}</span>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 md:hidden">
            <div className="container-page flex flex-col gap-2 py-3">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-white/85 hover:bg-white/5 hover:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  {n.label}
                </a>
              ))}
              <a className="btn-secondary mt-2" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
                {t('hero.ctaSecondary')}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <main id="top">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(800px_circle_at_20%_0%,rgba(249,115,22,0.25),transparent_60%),radial-gradient(700px_circle_at_80%_10%,rgba(59,130,246,0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(2,6,23,0.8),rgba(2,6,23,1))]" />
          </div>

          <div className="container-page py-16 sm:py-20">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80 ring-1 ring-white/15">
                  <span className="h-2 w-2 rounded-full bg-accent-400" />
                  {t('hero.eyebrow')}
                </div>

                <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
                  {t('hero.title')}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                  {t('hero.subtitle')}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a className="btn-primary" href="#contact">
                    {t('hero.ctaPrimary')}
                  </a>
                  <a className="btn-secondary" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
                    {t('hero.ctaSecondary')}
                  </a>
                </div>

                <ul className="mt-8 grid gap-2 text-sm text-white/75 sm:grid-cols-2">
                  {(['hero.bullets.b1', 'hero.bullets.b2', 'hero.bullets.b3'] as const).map((k) => (
                    <li key={k} className="flex items-center gap-2">
                      <span className="grid h-5 w-5 place-items-center rounded-md bg-white/10 ring-1 ring-white/15">
                        ✓
                      </span>
                      {t(k)}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card p-6 sm:p-8">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="text-xs font-semibold text-white/60">ALBCON GROUP</div>
                    <div className="mt-1 text-xl font-extrabold">Construction & Maintenance</div>
                    <div className="mt-2 text-sm text-white/70">
                      {t('services.subtitle')}
                    </div>
                  </div>
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-500 text-xl font-black">
                    AG
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    { title: t('services.items.construction.title'), desc: t('services.items.construction.desc') },
                    { title: t('services.items.maintenance.title'), desc: t('services.items.maintenance.desc') },
                    { title: t('services.items.renovation.title'), desc: t('services.items.renovation.desc') },
                    { title: t('services.items.facade.title'), desc: t('services.items.facade.desc') },
                  ].map((s) => (
                    <div key={s.title} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                      <div className="text-sm font-bold">{s.title}</div>
                      <div className="mt-1 text-xs leading-relaxed text-white/70">{s.desc}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                  <div className="text-sm font-semibold text-white/80">{contact.email}</div>
                  <a className="btn-primary py-2" href="#contact">
                    {t('nav.contact')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="container-page py-16">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-extrabold">{t('services.title')}</h2>
            <p className="max-w-3xl text-white/70">{t('services.subtitle')}</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(
              [
                'construction',
                'renovation',
                'maintenance',
                'electrical',
                'plumbing',
                'facade',
              ] as const
            ).map((k) => (
              <div key={k} className="card p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-base font-bold">{t(`services.items.${k}.title`)}</div>
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                    {k === 'electrical' ? '⚡' : k === 'plumbing' ? '💧' : k === 'facade' ? '🧱' : '🏗️'}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {t(`services.items.${k}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-y border-white/10 bg-white/[0.03]">
          <div className="container-page py-16">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-extrabold">{t('projects.title')}</h2>
              <p className="max-w-3xl text-white/70">{t('projects.subtitle')}</p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {(['p1', 'p2', 'p3'] as const).map((p) => (
                <article key={p} className="card overflow-hidden">
                  <div className="h-32 bg-[linear-gradient(135deg,rgba(59,130,246,0.25),rgba(249,115,22,0.25))]" />
                  <div className="p-6">
                    <h3 className="text-base font-bold">{t(`projects.cards.${p}.title`)}</h3>
                    <p className="mt-2 text-sm text-white/70">{t(`projects.cards.${p}.desc`)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="container-page py-16">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold">{t('about.title')}</h2>
              <p className="mt-3 max-w-xl text-white/70">{t('about.subtitle')}</p>

              <ul className="mt-6 grid gap-3">
                {(['p1', 'p2', 'p3'] as const).map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-lg bg-accent-500/20 text-accent-200 ring-1 ring-accent-400/30">
                      ✓
                    </span>
                    <span className="text-sm text-white/80">{t(`about.points.${p}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {(['s1', 's2', 's3'] as const).map((s) => (
                <div key={s} className="card p-6 text-center">
                  <div className="text-2xl font-black text-white">{t(`about.stats.${s}.k`)}</div>
                  <div className="mt-2 text-xs font-semibold text-white/60">{t(`about.stats.${s}.v`)}</div>
                </div>
              ))}
              <div className={clsx('card p-6 sm:col-span-3')}>
                <div className="text-sm font-bold">{t('brand.tagline')}</div>
                <p className="mt-2 text-sm text-white/70">
                  {t('hero.subtitle')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-white/10 bg-white/[0.03]">
          <div className="container-page py-16">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-2xl font-extrabold">{t('contact.title')}</h2>
                <p className="mt-3 max-w-xl text-white/70">{t('contact.subtitle')}</p>

                <div className="mt-6 grid gap-3">
                  <div className="card p-5">
                    <div className="text-xs font-semibold text-white/60">{t('contact.info.phoneLabel')}</div>
                    <a
                      className="mt-1 inline-block text-sm font-bold text-white hover:underline"
                      href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    >
                      {contact.phone}
                    </a>
                  </div>
                  <div className="card p-5">
                    <div className="text-xs font-semibold text-white/60">{t('contact.info.emailLabel')}</div>
                    <a className="mt-1 inline-block text-sm font-bold text-white hover:underline" href={`mailto:${contact.email}`}>
                      {contact.email}
                    </a>
                  </div>
                  <div className="card p-5">
                    <div className="text-xs font-semibold text-white/60">{t('contact.info.locationLabel')}</div>
                    <div className="mt-1 text-sm font-bold text-white">{t('contact.info.locationValue')}</div>
                  </div>
                </div>
              </div>

              <form
                className="card p-6"
                onSubmit={(e) => {
                  e.preventDefault()
                  window.location.href = mailtoHref
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm">
                    <span className="text-white/80">{t('contact.form.name')}</span>
                    <input
                      className="h-11 rounded-xl bg-white/5 px-3 text-white ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-accent-400"
                      value={form.name}
                      onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                      required
                    />
                  </label>
                  <label className="grid gap-2 text-sm">
                    <span className="text-white/80">{t('contact.form.email')}</span>
                    <input
                      type="email"
                      className="h-11 rounded-xl bg-white/5 px-3 text-white ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-accent-400"
                      value={form.email}
                      onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                      required
                    />
                  </label>
                  <label className="grid gap-2 text-sm sm:col-span-2">
                    <span className="text-white/80">{t('contact.form.phone')}</span>
                    <input
                      className="h-11 rounded-xl bg-white/5 px-3 text-white ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-accent-400"
                      value={form.phone}
                      onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
                    />
                  </label>
                  <label className="grid gap-2 text-sm sm:col-span-2">
                    <span className="text-white/80">{t('contact.form.message')}</span>
                    <textarea
                      className="min-h-[140px] resize-y rounded-xl bg-white/5 px-3 py-2 text-white ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-accent-400"
                      value={form.message}
                      onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                      required
                    />
                  </label>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="max-w-md text-xs text-white/60">{t('contact.form.note')}</p>
                  <button type="submit" className="btn-primary">
                    {t('contact.form.submit')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10">
          <div className="container-page flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
            <div className="text-sm text-white/70">
              © {new Date().getFullYear()} {t('brand.name')} — {t('footer.rights')}
            </div>
            <div className="flex flex-wrap gap-3">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="text-sm text-white/70 hover:text-white">
                  {n.label}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
