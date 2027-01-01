import type { ReactNode } from 'react'

/** An inner page. The ground is white, and the sections in components/kit stand on it. */
export function Page({ children }: { children: ReactNode }) {
  return <div className="overflow-x-clip bg-white">{children}</div>
}
