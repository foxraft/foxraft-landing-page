import { faqs, phases } from './engagement'

export interface DocHeading { id: string; title: string; /** Other words people may search for. */ also?: string; subs?: { id: string; title: string; also?: string }[] }

/** The contents of the documentation. The section list, the “On this page” list and the search all read from here. */
export const docGroups: { title: string; sections: DocHeading[] }[] = [
  {
    title: 'Start here',
    sections: [
      { id: 'overview', title: 'Overview', also: 'introduction getting started' },
      { id: 'parts', title: 'What we build', also: 'products offer', subs: [
        { id: 'part-data', title: 'Data', also: 'environments catalog experts' },
        { id: 'part-applications', title: 'Applications', also: 'solutions software integration' },
        { id: 'part-evaluation', title: 'Evaluation', also: 'tests evals leaderboards' },
      ] },
      { id: 'terms', title: 'Words we use', also: 'glossary definitions outcome gate milestone exception' },
    ],
  },
  {
    title: 'An engagement',
    sections: [
      { id: 'phases', title: 'The five phases', also: 'timeline process how we work', subs: phases.map(({ id, name, youGet }) => ({ id, title: name, also: `phase ${youGet.join(' ')}` })) },
      { id: 'done', title: 'A definition of done', also: 'template outcome measure acceptance', subs: [
        { id: 'done-example', title: 'A worked example', also: 'permit sample' },
        { id: 'done-check', title: 'Is yours clear enough?', also: 'checklist' },
      ] },
    ],
  },
  {
    title: 'Technical notes',
    sections: [
      { id: 'connections', title: 'Connecting systems', also: 'api integration files database read write', subs: [
        { id: 'connections-read', title: 'Read first' }, { id: 'connections-suggest', title: 'Then suggest' }, { id: 'connections-act', title: 'Then act' },
      ] },
      { id: 'data-access', title: 'Data and access', also: 'security privacy hosting ownership retention' },
    ],
  },
  {
    title: 'Reference',
    sections: [
      { id: 'status', title: 'What the labels mean', also: 'available today built per engagement platform direction in development status' },
      { id: 'questions', title: 'Questions', also: 'faq fees payment' },
      { id: 'help', title: 'Get help', also: 'contact support' },
    ],
  },
]

export interface DocHit { id: string; title: string; within: string; also: string; /** A question, which opens when it’s picked. */ question?: boolean }

export const docIndex: DocHit[] = [
  ...docGroups.flatMap((group) => group.sections.flatMap(({ id, title, also = '', subs = [] }) => [
    { id, title, also, within: group.title },
    ...subs.map((sub) => ({ id: sub.id, title: sub.title, also: sub.also ?? '', within: title })),
  ])),
  ...faqs.map(({ question, answer }) => ({ id: 'questions', title: question, also: answer, within: 'Questions', question: true })),
]
