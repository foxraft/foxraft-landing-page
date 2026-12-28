import { StoryStage } from '@/components/sections/home/story-stage'

/** Three industries, shown one at a time. Their worked examples are on the Industries page. Not a `Section`, because the stage runs the full width of the screen. */
export function Industries() {
  return (
    <section id="applications" aria-labelledby="industries-title" className="day overflow-clip pb-16 pt-20 lg:pb-24 lg:pt-28">
      <div className="shell">
        <h2 id="industries-title" className="max-w-[24ch] text-plate">Intelligence for complex, <span className="whitespace-nowrap">real-world</span> operations.</h2>
      </div>
      <StoryStage />
    </section>
  )
}
