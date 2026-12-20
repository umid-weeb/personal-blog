import { Suspense, lazy, useEffect } from 'react'
import { WorldProvider, useWorld } from '@/state/WorldContext'
import { useControls } from '@/hooks/useControls'
import { articleSlug, navigate, routes, usePathname } from '@/lib/router'
import { Home } from '@/components/site/Home'
import { BlogArticle, BlogIndex } from '@/components/site/Blog'
import { Boot } from '@/components/ui/Boot'
import { Hud } from '@/components/ui/Hud'
import { Joystick } from '@/components/ui/Joystick'
import { Cursor } from '@/components/ui/Cursor'
import { ZonePanel } from '@/components/ui/Panels'
import { ProjectPanel } from '@/components/ui/ProjectPanel'
import { getArticle } from '@/data/lab'
import { site } from '@/data/site'
import { LanguageProvider } from '@/state/LanguageContext'
import '@/styles/ui.css'
import '@/styles/site.css'

/**
 * The station is the only thing that pulls three.js, so it stays behind a
 * dynamic import. On a phone — where the landing page is the default — the
 * renderer is never fetched at all unless somebody asks for the demo.
 */
const World = lazy(() => import('@/components/world/World'))

/**
 * Four routes.
 *
 *   /            the portfolio page, on every device
 *   /world       the 3D demo, explicitly, on any device
 *   /blog        the write-ups
 *   /blog/:slug  one write-up
 *
 * The page is the site everywhere: a recruiter reaches the content faster by
 * reading it than by walking a station. The world is an optional demo.
 */
function Routes() {
  const pathname = usePathname()
  const { hasWebGL } = useWorld()

  const slug = articleSlug(pathname)
  const worldAvailable = hasWebGL

  useDocumentTitle(pathname, slug)

  if (slug) return <BlogArticle slug={slug} />
  if (pathname === routes.blog) return <BlogIndex />

  /* The page is the front door on every device; the station is opt-in. */
  if (pathname !== routes.world) return <Home canEnterWorld={worldAvailable} />

  if (!worldAvailable) {
    /* Someone who asked for /world without a context should not get a blank
       page — send them home and leave no dead entry in the history. */
    navigate(routes.home, { replace: true })
    return <Home canEnterWorld={false} />
  }

  return <WorldExperience />
}

function WorldExperience() {
  useControls()

  return (
    <>
      <Suspense fallback={null}>
        <World />
      </Suspense>

      <Boot />
      <Hud />
      <Joystick />
      <ZonePanel />
      <ProjectPanel />
      <Cursor />
    </>
  )
}

/**
 * The title is the only per-route metadata that can be set client-side and
 * still matter — it is what a tab, a bookmark and a shared link show.
 */
function useDocumentTitle(pathname: string, slug: string | null) {
  useEffect(() => {
    const article = slug ? getArticle(slug) : undefined

    document.title = article
      ? `${article.meta.title} — ${site.person}`
      : pathname === routes.blog
        ? `Blog — ${site.title}`
        : pathname === routes.world
          ? `Ibroximjon Space — ${site.person}`
          : site.title
  }, [pathname, slug])
}

export default function App() {
  return (
    <LanguageProvider>
      <WorldProvider>
        <Routes />
      </WorldProvider>
    </LanguageProvider>
  )
}
