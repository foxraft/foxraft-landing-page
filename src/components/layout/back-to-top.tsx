'use client'

import { ArrowUp } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'

export function BackToTop() {
  const [shown, setShown] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setShown(y > window.innerHeight * 1.2))

  return (
    <AnimatePresence>
      {shown && (
        <motion.button
          type="button"
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 grid size-12 place-items-center rounded-md bg-white shadow-lift ring-1 ring-ink/15 transition-colors hover:bg-fox"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          onClick={() => {
            window.scrollTo({ top: 0 })
            document.getElementById('top')?.focus({ preventScroll: true })
          }}
        >
          <ArrowUp size={20} aria-hidden="true" />
          <motion.span className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-fox" style={{ scaleX: scrollYProgress }} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
