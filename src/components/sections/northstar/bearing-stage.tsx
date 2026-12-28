'use client'

import { useEffect, useId } from 'react'
import { ProductMark } from '@/components/brand/product-mark'
import { Sim } from '@/components/ui/sim'
import { northstar, plans, type Plan } from '@/data/northstar'
import { Meaning, Standing } from './bearing-decision'
import { Lanes } from './bearing-lanes'
import { Facts, Table } from './bearing-table'
import { useNorthstar } from './state'

const suggested = plans.find(({ recommended }) => recommended)!
const opening = ['Risk assessment completed', 'Recommendation generated']

/** The decision workspace: three responses on one time axis and in one table. Choosing one redraws both, and Den carries on with it. */
export function BearingStage() {
  const { plan, run, events, setPlan, log } = useNorthstar()
  const field = useId()
  // Den runs the suggestion if it’s started before anyone chooses, so by then it counts as chosen.
  const chosen = plans.find(({ id }) => id === plan) ?? (run === 'idle' ? null : suggested)
  const shown = chosen ?? suggested

  // The two lines that explain where the suggestion came from, once each, before anyone chooses.
  const next = chosen ? undefined : opening.find((text) => !events.some((event) => event.text === text))
  useEffect(() => {
    if (!next) return
    const timer = setTimeout(() => log('bearing', next), 500)
    return () => clearTimeout(timer)
  }, [next, log])

  const choose = (to: Plan) => {
    setPlan(to.id)
    log('bearing', `${to.name} selected`)
  }

  return (
    <div className="@container border border-line bg-paper text-[0.9375rem]">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-4 py-2">
        <ProductMark id="bearing" className="size-5" />
        <p className="font-medium">Bearing</p>
        <p className="text-soft @max-xl:order-1 @max-xl:w-full">Responses to the vibration on {northstar.pump}</p>
        <Sim className="@min-[20rem]:ml-auto" />
      </div>
      <div className="grid [--rail:8.5rem] @xl:grid-cols-2 @4xl:grid-cols-[minmax(0,1fr)_22rem] @4xl:[--rail:13.75rem]">
        <div className="@xl:col-span-2"><Lanes field={field} chosen={chosen} shown={shown} onChoose={choose} /></div>
        <div className="@max-xl:order-1 @xl:col-span-2"><Table field={field} chosen={chosen} shown={shown} /><Facts shown={shown} /></div>
        <Meaning shown={shown} suggested={suggested} />
        <div className="grid @max-xl:order-2"><Standing plan={chosen} run={run} /></div>
      </div>
    </div>
  )
}
