import { SayIt } from '@/components/say-it'
import { Explorer } from '@/components/services/explorer'
import { Guess } from '@/components/services/guess'
import { Switchboard } from '@/components/services/switchboard'

export default function Services() {
  return (
    <>
      <Switchboard />
      <Explorer />
      <Guess />
      <SayIt tone="white" title="Now, yours." />
    </>
  )
}
