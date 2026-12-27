'use client'

import clsx from 'clsx'
import Link from 'next/link'
import { Fragment, useState } from 'react'
import { industries } from '@/data/industries'
import { solutions } from '@/data/solutions'

/** Every solution against every industry. Hovering lights the row and the column. */
export function SolutionMatrix() {
  const [over, setOver] = useState<{ row: string; col: string } | null>(null)
  const rows = [...solutions].sort((a, b) => b.industries.length - a.industries.length || a.name.localeCompare(b.name))

  return (
    <>
      {/* A grid this wide only works on a wide screen. Everywhere else, each solution lists its industries. */}
      <ul className="border-t border-line xl:hidden">
        {rows.map((solution) => (
          <li key={solution.slug} className="grid gap-x-8 gap-y-1.5 border-b border-line py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <Link href={`/solutions/${solution.slug}`} className="self-start text-sub font-medium decoration-fox decoration-2 underline-offset-4 hover:underline">{solution.name}</Link>
            <p className="leading-relaxed text-soft"><span className="text-ink">Could fit:</span> {industries.filter(({ id }) => solution.industries.includes(id)).map(({ name }) => name).join(', ')}</p>
          </li>
        ))}
      </ul>
      <div className="max-xl:hidden">
        <p aria-hidden="true" className="mb-5 flex gap-8 text-[0.9375rem] text-soft">
          <span className="flex items-center gap-2.5"><span className="size-3 bg-fox" /> Could fit</span>
          <span className="flex items-center gap-2.5"><span className="size-1 bg-soft" /> Not a focus</span>
        </p>
        <div className="border border-line bg-white">
          <table className="w-full table-fixed border-collapse text-[0.9375rem]" onMouseLeave={() => setOver(null)}>
            <thead>
              <tr>
                <th className="w-68 bg-white p-4 text-left align-bottom font-medium leading-tight lg:pl-6">Solution</th>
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
                  <th scope="row" className={clsx('bg-white p-0 text-left font-medium transition-colors', over?.row === solution.slug && 'bg-paper')}>
                    <Link href={`/solutions/${solution.slug}`} className="block px-4 py-3 outline-offset-[-3px] hover:underline lg:pl-6">{solution.name}</Link>
                  </th>
                  {industries.map((industry) => {
                    const fits = solution.industries.includes(industry.id)
                    const lit = over && (over.row === solution.slug || over.col === industry.id)
                    return (
                      <td key={industry.id} onMouseEnter={() => setOver({ row: solution.slug, col: industry.id })} className={clsx('h-12 text-center transition-colors', lit && 'bg-paper')}>
                        {fits ? (
                          <>
                            <span aria-hidden="true" className={clsx('mx-auto block size-3 bg-fox transition-transform duration-200', over?.row === solution.slug && over.col === industry.id && 'scale-150')} />
                            <span className="sr-only">Could fit</span>
                          </>
                        ) : (
                          <span className="mx-auto block size-1 bg-soft"><span className="sr-only">Not a focus</span></span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
