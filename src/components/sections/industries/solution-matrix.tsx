'use client'

import clsx from 'clsx'
import Link from 'next/link'
import { Fragment, useState } from 'react'
import { FoxHead } from '@/components/brand/logo'
import { industries } from '@/data/industries'
import { solutions } from '@/data/solutions'

/** Every solution against every industry. Hovering lights the row and the column. */
export function SolutionMatrix() {
  const [over, setOver] = useState<{ row: string; col: string } | null>(null)
  const rows = [...solutions].sort((a, b) => b.industries.length - a.industries.length || a.name.localeCompare(b.name))

  return (
    <div className="relative overflow-x-auto rounded-lg border border-line bg-white" tabIndex={0} role="region" aria-label="Solutions by industry">
      <table className="w-full min-w-[72rem] table-fixed border-collapse text-[0.9375rem]" onMouseLeave={() => setOver(null)}>
        <thead>
          <tr>
            <th className="sticky left-0 z-10 w-68 bg-white p-4 text-left align-bottom font-medium leading-tight lg:pl-6">Solution</th>
            {industries.map((industry) => (
              <th key={industry.id} scope="col" className={clsx('px-1 py-4 text-center align-bottom font-medium leading-tight transition-colors', over?.col === industry.id ? 'text-ink' : 'text-soft')}>
                {industry.name.split(' ').map((word) => <Fragment key={word}><span className="whitespace-nowrap">{word}</span> </Fragment>)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((solution) => (
            <tr key={solution.slug} className="border-t border-line">
              <th scope="row" className={clsx('sticky left-0 z-10 bg-white p-0 text-left font-medium transition-colors', over?.row === solution.slug && 'bg-paper')}>
                <Link href={`/solutions/${solution.slug}`} className="block px-4 py-3 outline-offset-[-3px] hover:underline lg:pl-6">{solution.name}</Link>
              </th>
              {industries.map((industry) => {
                const fits = solution.industries.includes(industry.id)
                const lit = over && (over.row === solution.slug || over.col === industry.id)
                return (
                  <td key={industry.id} onMouseEnter={() => setOver({ row: solution.slug, col: industry.id })} className={clsx('h-12 text-center transition-colors', lit && 'bg-paper')}>
                    {fits ? (
                      <>
                        <FoxHead className={clsx('mx-auto h-4 w-auto fill-fox transition-transform duration-200', over?.row === solution.slug && over.col === industry.id && 'scale-150')} />
                        <span className="sr-only">Fits</span>
                      </>
                    ) : (
                      <span className="mx-auto block size-1 rounded-full bg-ink/20"><span className="sr-only">Not a focus</span></span>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
