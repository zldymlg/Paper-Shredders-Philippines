import { Button, PageHero } from '../components/ui'
import { useRouter } from '../lib/router'
import { useSeo } from '../lib/seo'

export default function NotFound() {
  const { path } = useRouter()
  useSeo({
    title: 'Page not found',
    description: 'The page you are looking for could not be found.',
    path,
    noindex: true,
  })
  return (
    <PageHero crumbs={[{ name: 'Home', path: '/' }, { name: 'Not found', path: '/404' }]} title={<>This page was <strong className="font-bold text-brand-400">shredded.</strong></>} intro="We couldn't find the page you were looking for.">
      <div className="mt-8"><Button to="/paper-shredders-list">Browse paper shredders</Button></div>
    </PageHero>
  )
}
