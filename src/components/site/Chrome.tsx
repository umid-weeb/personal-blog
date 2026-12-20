import { useEffect, useState, type ReactNode } from 'react'
import { footer, identity, nav } from '@/data/profile'
import { routes } from '@/lib/router'
import { useLanguage, type Language } from '@/state/LanguageContext'
import { Link } from './Link'

type Theme = 'dark' | 'light'

const THEME_KEY = 'site-theme'
const LANGUAGES: Language[] = ['uz', 'en', 'ru']

function initialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem(THEME_KEY)
  if (saved === 'dark' || saved === 'light') return saved
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    window.localStorage.setItem(THEME_KEY, theme)
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0d10' : '#fafaf7')
  }, [theme])

  return { theme, toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) }
}

interface ShellProps {
  children: ReactNode
  /** Section anchors are only meaningful on the home page. */
  home?: boolean
  canEnterWorld?: boolean
}

/** Header, footer and theme for every page route. Not used inside the world. */
export function PageShell({ children, home = false, canEnterWorld = false }: ShellProps) {
  const { theme, toggle } = useTheme()
  const { language, setLanguage } = useLanguage()
  const anchor = (id: string) => (home ? `#${id}` : `${routes.portfolio}#${id}`)

  return (
    <div className="tp" data-theme={theme}>
      <a className="tp-skip" href="#content">
        skip to content
      </a>
      <header className="tp-head">
        <div className="tp-wrap tp-head__row">
          <Link className="tp-mark" to={routes.portfolio}>
            {identity.handle}
            <span className="tp-caret" aria-hidden>
              _
            </span>
          </Link>

          <nav className="tp-nav" aria-label="Site">
            <a className="tp-nav__wide" href={anchor('about')}>{nav.about[language]}</a>
            <a href={anchor('projects')}>{nav.projects[language]}</a>
            <a className="tp-nav__wide" href={anchor('skills')}>
              {nav.skills[language]}
            </a>
            <Link to={routes.blog}>{nav.blog[language]}</Link>
            <a className="tp-nav__wide" href={anchor('contact')}>
              {nav.contact[language]}
            </a>
          </nav>

          <div className="tp-tools">
            <div className="tp-langs" role="group" aria-label="Language">
              {LANGUAGES.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={language === option}
                  className={language === option ? 'is-on' : ''}
                  onClick={() => setLanguage(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <button type="button" className="tp-theme" onClick={toggle} aria-label={nav.theme[language]}>
              [{theme}]
            </button>
          </div>
        </div>
      </header>

      <main id="content" className="tp-wrap">
        {children}
      </main>

      <footer className="tp-wrap tp-foot">
        <p>
          <span className="tp-accent">$</span> {footer[language]} — © {new Date().getFullYear()} {identity.domain}
        </p>
        {canEnterWorld && (
          <Link className="tp-foot__demo" to={routes.world}>
            {nav.demo[language]} ↗
          </Link>
        )}
      </footer>
    </div>
  )
}
