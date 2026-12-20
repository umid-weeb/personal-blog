import { articles, getArticle } from '@/data/lab'
import { writing } from '@/data/profile'
import { routes } from '@/lib/router'
import { useLanguage } from '@/state/LanguageContext'
import { PageShell } from './Chrome'
import { Link } from './Link'

function Prompt({ command }: { command: string }) {
  return (
    <p className="tp-prompt">
      <span className="tp-accent">~ $</span> {command}
    </p>
  )
}

/** `/blog` — every write-up. New posts appear by adding a file to src/content/lab. */
export function BlogIndex() {
  const { language } = useLanguage()
  const note = writing.enOnly[language]

  return (
    <PageShell>
      <section className="tp-hero tp-hero--small">
        <Prompt command="ls ./blog" />
        <h1 className="tp-h1">blog</h1>
        <p className="tp-lead">
          {writing.lead[language]} {note && <span className="tp-dim">{note}</span>}
        </p>
      </section>

      {articles.length === 0 ? (
        <p className="tp-dim">{writing.empty[language]}</p>
      ) : (
        <ol className="tp-index">
          {articles.map((a) => (
            <li key={a.meta.slug}>
              <Link className="tp-entry" to={routes.article(a.meta.slug)}>
                <span className="tp-entry__title">{a.meta.title}</span>
                <span className="tp-entry__summary">{a.meta.summary}</span>
                <span className="tp-entry__meta tp-mono">
                  {a.meta.project && <span className="tp-accent">{a.meta.project}</span>}
                  {a.meta.tags.map((t) => (
                    <span key={t}>#{t.toLowerCase()}</span>
                  ))}
                  <span>
                    {a.meta.minutes} {writing.min[language]}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </PageShell>
  )
}

/** `/blog/:slug` — one write-up. */
export function BlogArticle({ slug }: { slug: string }) {
  const { language } = useLanguage()
  const article = getArticle(slug)

  if (!article) {
    return (
      <PageShell>
        <section className="tp-hero tp-hero--small">
          <Prompt command={`cat ./blog/${slug}.md`} />
          <p className="tp-lead">{writing.notFound[language]}</p>
          <Link className="tp-more" to={routes.blog}>
            ← {writing.all[language]}
          </Link>
        </section>
      </PageShell>
    )
  }

  const index = articles.findIndex((a) => a.meta.slug === slug)
  const next = articles[index + 1]

  return (
    <PageShell>
      <article>
        <header className="tp-hero tp-hero--small">
          <p className="tp-crumbs tp-mono">
            <Link to={routes.blog}>← blog</Link>
            {article.meta.project && <span className="tp-accent">{article.meta.project}</span>}
            <span>
              {article.meta.minutes} {writing.min[language]}
            </span>
          </p>
          <h1 className="tp-h1 tp-h1--article">{article.meta.title}</h1>
          <p className="tp-lead">{article.meta.summary}</p>
        </header>

        {/* Compiled from local .md files at build time by plugins/markdown —
            authored content in this repo, never anything a visitor supplied. */}
        <div className="tp-prose" dangerouslySetInnerHTML={{ __html: article.html }} />
      </article>

      <nav className="tp-next" aria-label="More posts">
        {next ? (
          <Link to={routes.article(next.meta.slug)} className="tp-post">
            <span className="tp-dim tp-mono">{writing.next[language]} →</span>
            <span className="tp-post__title">{next.meta.title}</span>
          </Link>
        ) : (
          <Link className="tp-more" to={routes.blog}>
            ← {writing.all[language]}
          </Link>
        )}
      </nav>
    </PageShell>
  )
}
