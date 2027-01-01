import { Meter, Screen } from './screen'

const roofs = [[40, 36, 74, 46], [150, 30, 52, 60], [236, 44, 90, 40], [60, 128, 60, 62], [170, 132, 84, 44], [300, 120, 58, 76], [420, 40, 70, 52], [410, 140, 92, 46]] as const

/** Buildings seen from above: seven found, one missed. */
export function ImageScreen() {
  return (
    <Screen title="Roofs after a storm, image 12">
      <svg viewBox="0 0 540 230" className="w-full" fill="none" role="img" aria-label="A street seen from above. The model marked seven of eight roofs and missed one.">
        <path d="M0 108H540M380 0V230" className="stroke-white" strokeWidth="14" />
        {roofs.map(([x, y, w, h], i) => (
          <g key={x}>
            <path d={`M${x} ${y}h${w}v${h}h${-w}ZM${x} ${y + h / 2}h${w}`} className="fill-paper stroke-edge" />
            <path d={`M${x - 7} ${y - 7}h${w + 14}v${h + 14}h${-w - 14}Z`} className={i === 5 ? 'stroke-fox' : 'stroke-ink'} strokeWidth="2" strokeDasharray={i === 5 ? '5 5' : undefined} />
          </g>
        ))}
      </svg>
      <dl className="mt-auto grid grid-cols-3 gap-4 border-t border-line pt-5">
        {[['Found', '7'], ['Missed', '1'], ['False alarms', '0']].map(([name, value]) => <div key={name}><dt className="text-sm text-soft">{name}</dt><dd className="mt-1 text-head">{value}</dd></div>)}
      </dl>
    </Screen>
  )
}

export function LanguageScreen() {
  return (
    <Screen title="Two answers to one question">
      <p className="text-lead">“Do I need a permit for a garden shed?”</p>
      <div className="mt-5 grid grow gap-2.5 sm:grid-cols-2">
        {([['System 1', 'No, sheds never need a permit.', 28, 'Wrong, and sure of it'], ['System 2', 'Not if it’s under 10 square meters. Above that, yes.', 92, 'Matches rule 4']] as const).map(([name, text, score, note]) => (
          <div key={name} className="flex flex-col rounded-lg bg-paper p-4">
            <p className="text-sm text-soft">{name}</p>
            <p className="mb-6 mt-2 leading-relaxed">{text}</p>
            <div className="mt-auto"><p className="mb-2 flex items-baseline justify-between gap-3"><span className="text-head">{score}</span><span className="text-right text-sm text-soft">{note}</span></p><Meter value={score} fox={score > 50} /></div>
          </div>
        ))}
      </div>
    </Screen>
  )
}
