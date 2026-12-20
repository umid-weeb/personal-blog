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
 *   /            desktop: boot screen (demo tour or portfolio); touch: the page
 *   /portfolio   the portfolio page, on every device
 *   /world       the 3D demo, explicitly, on any device
 *   /blog        the write-ups
 *   /blog/:slug  one write-up
 *
 * A phone reaches the content faster by reading it than by walking a station
 * on a small screen, so touch devices skip the boot screen.
 */
function Routes() {
  const pathname = usePathname()
  const { hasWebGL, isTouch } = useWorld()

  const slug = articleSlug(pathname)

  useDocumentTitle(pathname, slug)

  if (slug) return <BlogArticle slug={slug} />
  if (pathname === routes.blog) return <BlogIndex />

  if (pathname === routes.portfolio) return <Home canEnterWorld={hasWebGL} />

  /* `/` on a desktop opens the station's boot screen, which offers both
     doors: the demo tour and the portfolio. A phone, or anything without
     WebGL, gets the portfolio page straight away. */
  const wantsWorld = pathname === routes.world || (pathname === routes.home && !isTouch)
  if (!wantsWorld || !hasWebGL) {
    if (pathname === routes.world && !hasWebGL) navigate(routes.home, { replace: true })
    return <Home canEnterWorld={hasWebGL} />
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
