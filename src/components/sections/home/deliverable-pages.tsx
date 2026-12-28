import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Logo } from '@/components/brand/logo'
import type { Bar, Block, Deliverable, Part } from '@/data/deliverables'
import css from './deliverable.module.css'

const percent = (share: number) => `${Math.round(share * 1e4) / 100}%`

/** Every page. Parts carry `data-part`, which the viewer’s contents list jumps to. */
export function DeliverablePages({ doc }: { doc: Deliverable }) {
  return doc.pages.map((parts, i) => {
    const before = doc.pages.slice(0, i).flat().length
    return (
      <article key={i} aria-label={`Page ${i + 1} of ${doc.pages.length}`} className={css.page}>
        <div className={css.letterhead}>
          <Logo className={css.logo} />
          <span className={css.number}>{doc.number}, version {doc.version}</span>
          <span className={css.sample}>Sample</span>
        </div>
        {i === 0 && (
          <div className={css.cover}>
            <p className={css.type}>{doc.name}</p>
            <h3 className={css.title}>{doc.title}</h3>
            <dl className={css.meta}>{doc.meta.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <p className={css.summary}>{doc.summary}</p>
          </div>
        )}
        {parts.map((part, j) => <PartView key={part.title} part={part} index={before + j} />)}
        <div className={css.footer}>
          <span>Sample document. Northstar Industries is fictional. Its records, dates and amounts are made up.</span>
          <span>Page {i + 1} of {doc.pages.length}</span>
        </div>
      </article>
    )
  })
}

function PartView({ part, index }: { part: Part; index: number }) {
  return (
    <section data-part={index} className={clsx(css.part, part.wide && css.wide)}>
      <h4 tabIndex={-1} className={css.heading}><span>{index + 1}</span> <span>{part.title}</span></h4>
      <div className={css.body}>{part.blocks.map((block, i) => <BlockView key={i} block={block} />)}</div>
    </section>
  )
}

function BlockView({ block }: { block: Block }): ReactNode {
  switch (block.kind) {
    case 'text': return <p>{block.text}</p>
    case 'lead': return <p className={css.lead}>{block.text}</p>
    case 'facts': return <dl className={css.facts}>{block.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    case 'columns': return <div className={css.lists}>{block.lists.map(({ title, items }) => <div key={title}><h5>{title}</h5><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}</div>
    case 'signature': return <div className={css.signature}><span>Signature, {block.role.toLowerCase()}</span><span>Date</span></div>
    case 'table': return <Table {...block} />
    case 'bars': return <Bars {...block} />
    case 'architecture': return <Architecture caption={block.caption} />
  }
}

/** The roles are written out because phones lay the rows out as blocks, which would otherwise stop it being a table. */
function Table({ head, rows, widths, pick, small }: Extract<Block, { kind: 'table' }>) {
  return (
    <div>
      {small && <p className={css.small}>{small}</p>}
      <table role="table" className={css.table}>
        {widths && <colgroup>{widths.map((width, i) => <col key={i} style={{ width: `${width}%` }} />)}</colgroup>}
        <thead role="rowgroup"><tr role="row">{head.map((name) => <th key={name} role="columnheader" scope="col">{name}</th>)}</tr></thead>
        <tbody role="rowgroup">
          {rows.map(([first, ...rest], i) => (
            <tr key={first} role="row" className={i === pick ? css.pick : undefined}>
              <th role="rowheader" scope="row">{first}{i === pick && <span className={css.caption}>Recommended</span>}</th>
              {rest.map((cell, j) => <td key={head[j + 1]} role="cell" data-label={head[j + 1]}><span>{cell}</span></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Bars({ label, ticks, rows, caption }: Extract<Block, { kind: 'bars' }>) {
  return (
    <figure>
      <div className={css.bars}>
        <p className="sr-only">{label}</p>
        <div aria-hidden="true" className={css.ticks}>{ticks.map(({ at, name }) => <span key={name} style={{ left: percent(at) }}>{name}</span>)}</div>
        {rows.map((bar) => <Row key={bar.name} bar={bar} />)}
      </div>
      <figcaption className={css.caption} style={{ marginTop: 'calc(10 * var(--u))' }}>{caption}</figcaption>
    </figure>
  )
}

function Row({ bar }: { bar: Bar }) {
  const { from, to = from, beside } = bar
  return (
    <div className={css.row}>
      <span>{bar.name}</span>
      <div className={css.track}>
        <span style={{ left: percent(from), width: bar.to ? percent(to - from) : undefined }} className={clsx(css.bar, css[bar.look], !bar.to && css.moment)}>{!beside && bar.text}</span>
        {beside === 'after' && <span style={{ left: `calc(${percent(to)} + 18 * var(--u))` }} className={css.beside}>{bar.text}</span>}
        {beside === 'before' && <span style={{ right: `calc(${percent(1 - from)} + 8 * var(--u))` }} className={css.beside}>{bar.text}</span>}
      </div>
    </div>
  )
}

function Architecture({ caption }: { caption: string }) {
  return (
    <figure>
      <div className={css.architecture}>
        <div className={css.systems}>
          <p className={css.sideTitle}>Read from</p>
          <ul>{['Equipment sensors', 'Maintenance history', 'ERP inventory', 'Procurement records', 'Operational email', 'Production schedule'].map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
        <span aria-hidden="true" className={css.arrow} />
        <div className={css.environment}>
          <p>Inside Northstar’s environment</p>
          <div className={css.stage}><strong>Span connects.</strong> One picture of each pump, its order and its parts.</div>
          <div className={css.stage}><strong>Bearing compares.</strong> The responses, with cost, time and risk.</div>
          <div className={clsx(css.stage, css.person)}><strong>The manager decides.</strong> Approve, change or decline.</div>
          <div className={css.stage}><strong>Den carries it out.</strong> Only the approved steps.</div>
          <p className={css.rail}>Access rules and a record of every step, across all of it</p>
        </div>
        <span aria-hidden="true" className={css.arrow} />
        <div className={css.systems}>
          <p className={css.sideTitle}>Written to, once approved</p>
          <ul>{['Work orders', 'Parts and orders', 'Time slots', 'Notices'].map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
      </div>
      <figcaption className={css.caption} style={{ marginTop: 'calc(14 * var(--u))' }}>{caption}</figcaption>
    </figure>
  )
}
