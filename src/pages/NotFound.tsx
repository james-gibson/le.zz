import { Link } from 'react-router-dom'
import { AnomalyBanner } from '../components/thegridcn/anomaly-banner'
import { UplinkHeader } from '../components/thegridcn/uplink-header'
import { Button } from '../components/ui/button'
import { SECTIONS } from '../lib/content'
import { usePageMeta } from '../lib/usePageMeta'

export function NotFound() {
  usePageMeta('Not found', 'This route is not on the grid.')

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
      <UplinkHeader leftText="NAVIGATION // NO ROUTE" rightText="404" variant="amber" />
      <h1 className="sr-only">Not found — off grid</h1>
      <AnomalyBanner title="OFF GRID" subtitle="the requested route does not exist" />
      <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-6 text-muted-foreground">
        The path is the URL: a page exists because a Markdown file exists. This one has no file, so
        there is nothing here to render.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link to="/">Back to the cluster</Link>
        </Button>
        {SECTIONS.map((section) => (
          <Button key={section.id} asChild variant="outline">
            <Link to={`/${section.id}`}>{section.label}</Link>
          </Button>
        ))}
      </div>
    </div>
  )
}
