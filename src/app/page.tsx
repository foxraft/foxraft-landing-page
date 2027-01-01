import { Bar } from '@/components/sections/landing/bar'
import { Invite } from '@/components/sections/landing/invite'
import { Latest } from '@/components/sections/landing/latest'
import { Ring } from '@/components/sections/landing/ring'
import { Stage } from '@/components/sections/landing/stage'
import { Statement } from '@/components/sections/landing/statement'
import { Uses } from '@/components/sections/landing/uses'
import { site } from '@/data/site'
import { pageMeta } from '@/lib/metadata'

export const metadata = pageMeta({ title: `${site.name}: Intelligence that moves your business forward`, description: site.description, path: '/' })

/** One large sentence and one picture at a time: what it is, what it's made of, who controls it, where it works, how it's judged, and the way in. */
export default function HomePage() {
  return (
    <>
      <Stage />
      <Statement />
      <Ring />
      <Uses />
      <Bar />
      <Latest />
      <Invite />
    </>
  )
}
