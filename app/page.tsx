import { cms } from '@/lib/cms'
import { EventPlannerSite } from '@/components/event-planner-site'

export default async function Page() {
  const entries = await cms.getEntries('portfolio')
  const portfolio = entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      description: entry.data.description ?? '',
      image: entry.data.image ?? '',
      category: entry.data.category ?? 'weddings',
    }))

  return <EventPlannerSite portfolio={portfolio} />
}
