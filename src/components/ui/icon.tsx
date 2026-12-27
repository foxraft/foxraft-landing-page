import {
  Bell, Braces, ChartNoAxesColumn, Clock, Combine, Contact, Cpu, Database, FlaskConical, History, Inbox, Layers, ListChecks,
  MessageSquareText, Mic, MousePointerClick, Package, Plug, Receipt, ScanText, Search, Store, Target, TrendingUp, UserCheck,
  UserRound, Webhook, Workflow,
  type LucideProps,
} from 'lucide-react'

/** Data files name their icons with these keys, so content never imports UI code. */
const icons = {
  bell: Bell, braces: Braces, chart: ChartNoAxesColumn, clock: Clock, contact: Contact, cpu: Cpu, database: Database,
  flask: FlaskConical, history: History, inbox: Inbox, layers: Layers, listCheck: ListChecks, merge: Combine,
  message: MessageSquareText, mic: Mic, package: Package, person: UserRound, plug: Plug, pointer: MousePointerClick,
  receipt: Receipt, scan: ScanText, search: Search, store: Store, target: Target, trend: TrendingUp, userCheck: UserCheck,
  webhook: Webhook, workflow: Workflow,
}

export type IconName = keyof typeof icons

export function Icon({ name, ...props }: { name: IconName } & Omit<LucideProps, 'ref' | 'name'>) {
  const Glyph = icons[name]
  return <Glyph size={20} strokeWidth={1.75} aria-hidden="true" {...props} />
}
