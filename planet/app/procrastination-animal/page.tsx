import { publicPageMetadata } from '@/lib/seo'
import ProcrastinationAnimalApp from '@/components/reflections/ProcrastinationAnimalApp'

export const metadata = publicPageMetadata({
  title: "What's your procrastination animal?",
  description: 'Six quick questions, four procrastination animals and one small step to try. A playful SOR7ED reflection, not a diagnosis. No sign-in needed.',
  path: '/procrastination-animal',
})

export default function Page() { return <ProcrastinationAnimalApp /> }
