import type { ReactNode } from 'react'
import { about, contact, figures, identity, projects, sections, skills, writing } from '@/data/profile'
import { articles } from '@/data/lab'
import { routes } from '@/lib/router'
import { useLanguage } from '@/state/LanguageContext'
import { PageShell } from './Chrome'
import { Link } from './Link'

const LATEST_POSTS = 3

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="tp-section" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="tp-h2">
        <span className="tp-accent" aria-hidden>
          #
        </span>{' '}
        {title}
      </h2>
      {children}
    </section>
  )
}

function External({ href, children }: { href: string; children: ReactNode }) {
  const isInternal = href.startsWith('/')
  return (
    <a href={href} {...(isInternal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
      {children} <span aria-hidden>↗</span>
    </a>
  )
}

function Hero() {
  const { language } = useLanguage()
  return (
    <section className="tp-hero" aria-label={identity.name}>
      <p className="tp-prompt">
        <span className="tp-accent">~ $</span> {identity.prompt[language]}
      </p>
      <h1 className="tp-h1">{identity.name}</h1>
      <p className="tp-role">
        <span className="tp-dim">&gt;</span> {identity.role[language]}
        <span className="tp-cursor" aria-hidden>
          _
        </span>
      </p>
      <p className="tp-lead">{identity.intro[language]}</p>
    </section>
  )
}

function About() {
  const { language } = useLanguage()
  return (
    <Section id="about" title={sections.about[language]}>
      <p className="tp-text">{about.lead[language]}</p>
      <dl className="tp-kv">
        {about.rows.map((row) => (
          <div key={row.key.en} className="tp-kv__row">
            <dt>{row.key[language]}</dt>
            <dd>{row.href ? <External href={row.href}>{row.value[language]}</External> : row.value[language]}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function Projects() {
  const { language } = useLanguage()
  return (
    <Section id="projects" title={sections.projects[language]}>
      <ol className="tp-projects">
        {projects.map((p) => (
          <li key={p.id} className="tp-project">
            <div className="tp-project__head">
              <h3 className="tp-h3">{p.href ? <External href={p.href}>{p.name}</External> : p.name}</h3>
              <span className="tp-mono tp-dim">{p.role[language]}</span>
            </div>
            <p className="tp-text">{p.summary[language]}</p>
            <ul className="tp-points">
              {p.points.map((point) => (
                <li key={point.en}>{point[language]}</li>
              ))}
            </ul>
            <p className="tp-tags" aria-label="stack">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Figures() {
  const { language } = useLanguage()
  return (
    <Section id="numbers" title={sections.figures[language]}>
      <dl className="tp-figures">
        {figures.map((f) => (
          <div key={f.label.en} className="tp-figure">
            <dt>{f.label[language]}</dt>
            <dd className="tp-mono">{f.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function Skills() {
  const { language } = useLanguage()
  return (
    <Section id="skills" title={sections.skills[language]}>
      {skills.map((group) => (
        <div key={group.title.en} className="tp-skillgroup">
          <h3 className="tp-label">{group.title[language]}</h3>
          <ul className="tp-leaders">
            {group.items.map((item) => (
              <li key={item.name}>
                <span>{item.name}</span>
                <span className="tp-leaders__fill" aria-hidden />
                <span className="tp-mono tp-dim">{item.where}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  )
}

function Writing() {
  const { language } = useLanguage()
  const latest = articles.slice(0, LATEST_POSTS)
  return (
    <Section id="writing" title={sections.writing[language]}>
      <p className="tp-text">{writing.lead[language]}</p>
      {latest.length === 0 ? (
        <p className="tp-dim">{writing.empty[language]}</p>
      ) : (
        <ul className="tp-posts">
          {latest.map((a) => (
            <li key={a.meta.slug}>
              <Link to={routes.article(a.meta.slug)} className="tp-post">
                <span className="tp-post__title">{a.meta.title}</span>
                <span className="tp-mono tp-dim">
                  {a.meta.minutes} {writing.min[language]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p>
        <Link to={routes.blog} className="tp-more">
          {writing.all[language]} →
        </Link>
      </p>
    </Section>
  )
}

function Contact() {
  const { language } = useLanguage()
  return (
    <Section id="contact" title={sections.contact[language]}>
      <p className="tp-text">{contact.lead[language]}</p>
      <dl className="tp-kv">
        {contact.links.map((l) => (
          <div key={l.key} className="tp-kv__row">
            <dt>{l.key}</dt>
            <dd>
              <External href={l.href}>{l.value}</External>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

/** `/` on every device. The 3D station lives at `/world`. */
export function Home({ canEnterWorld }: { canEnterWorld: boolean }) {
  return (
    <PageShell home canEnterWorld={canEnterWorld}>
      <Hero />
      <About />
      <Projects />
      <Figures />
      <Skills />
      <Writing />
      <Contact />
    </PageShell>
  )
}
