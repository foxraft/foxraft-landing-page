import {
  Bell, Braces, Briefcase, ChartNoAxesColumn, Clock, Combine, Contact, Cpu, Database, Factory, FlaskConical, GraduationCap,
  HeartPulse, History, Inbox, Landmark, Layers, ListChecks, MessageSquareText, Mic, MousePointerClick, Package, Plug, Receipt,
  ScanText, Search, ShoppingBag, Store, Target, TrendingUp, Truck, UserCheck, UserRound, Users, Webhook, Workflow,
  type LucideProps,
} from 'lucide-react'

/** Data files name their icons with these keys, so content never imports UI code. */
const icons = {
  bag: ShoppingBag, bell: Bell, braces: Braces, briefcase: Briefcase, chart: ChartNoAxesColumn, clock: Clock, contact: Contact,
  cpu: Cpu, database: Database, factory: Factory, flask: FlaskConical, graduation: GraduationCap, heart: HeartPulse, history: History,
  inbox: Inbox, landmark: Landmark, layers: Layers, listCheck: ListChecks, merge: Combine, message: MessageSquareText, mic: Mic,
  package: Package, person: UserRound, plug: Plug, pointer: MousePointerClick, receipt: Receipt, scan: ScanText, search: Search,
  store: Store, target: Target, trend: TrendingUp, truck: Truck, userCheck: UserCheck, users: Users, webhook: Webhook, workflow: Workflow,
}

export type IconName = keyof typeof icons

export function Icon({ name, ...props }: { name: IconName } & Omit<LucideProps, 'ref' | 'name'>) {
  const Glyph = icons[name]
  return <Glyph size={20} strokeWidth={1.75} aria-hidden="true" {...props} />
}
