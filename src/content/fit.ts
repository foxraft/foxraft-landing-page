export interface FitQuestion {
  id: string
  ask: string
  weight: number
  /** A "no" here means the job can't be a good fit, however it scores elsewhere. */
  core?: boolean
  answers: [label: string, advice?: string][]
}

/** Answers run from best to worst: 2, 1 and 0 points. */
export const fitQuestions: FitQuestion[] = [
  { id: 'repeat', ask: 'How often does this work come up?', weight: 2, core: true, answers: [['Every day or week'], ['A few times a month', 'Save it up. A month’s worth in one go is easier to run.'], ['Hardly ever', 'Rare work seldom pays back the set-up. Look for something you do every week.']] },
  { id: 'screen', ask: 'Does it already arrive on a screen?', weight: 2, core: true, answers: [['Yes, as emails, files or records'], ['Some of it', 'Start with the part that’s already on a screen.'], ['No, it’s on paper or in person', 'Scan it or record it first. After that, AI can read it.']] },
  { id: 'rules', ask: 'Could you write down how to do it?', weight: 2, core: true, answers: [['Yes, on a page or two'], ['Mostly, with exceptions', 'Write down the three most common exceptions. People can take the rest.'], ['No, it’s all judgement', 'Pick one narrow part of it and try writing the rules for that.']] },
  { id: 'check', ask: 'Could a colleague tell a good one from a bad one?', weight: 2, core: true, answers: [['Yes, in a minute'], ['Yes, with some effort', 'Agree on a short checklist, so checking takes a minute.'], ['Not really', 'Decide what a good one looks like before anything else. Nobody can promise a result they can’t check.']] },
  { id: 'past', ask: 'Do you have past examples?', weight: 1, answers: [['Plenty'], ['A few', 'Put together 20 good ones and five bad ones.'], ['None', 'Start saving examples now. A few weeks is enough.']] },
  { id: 'risk', ask: 'What happens if one comes out wrong?', weight: 1, answers: [['We fix it and move on'], ['It costs us money', 'Check every one at first, then fewer once you trust the results.'], ['Someone could get hurt', 'Use AI to prepare the work, and have a person make every decision.']] },
]

export type Verdict = 'good' | 'maybe' | 'no' | 'person'

export const verdicts: Record<Verdict, { title: string; text: string; note: string }> = {
  good: { title: 'A good fit.', text: 'AI handles this kind of work well, with a person on the odd ones.', note: 'a good fit' },
  maybe: { title: 'It could work.', text: 'Fix the weak spots first, and it becomes a good fit.', note: 'could work, with some changes' },
  no: { title: 'Not yet.', text: 'As it stands, checking the results would cost you more than the work does.', note: 'not yet' },
  person: { title: 'Keep a person on this.', text: 'When a mistake could hurt someone, AI can help prepare the work. A person should make the decision.', note: 'needs a person making the decisions' },
}

/** `answers` holds the chosen answer for each question: 0 is best, 2 is worst. */
export function judge(answers: number[]) {
  const points = fitQuestions.map((question, i) => question.weight * (2 - answers[i]!))
  const most = fitQuestions.reduce((sum, question) => sum + question.weight * 2, 0)
  const score = points.reduce((sum, one) => sum + one, 0)
  const blocked = fitQuestions.some((question, i) => question.core && answers[i] === 2)
  const risky = answers[fitQuestions.findIndex((question) => question.id === 'risk')] === 2
  const verdict: Verdict = risky ? 'person' : score / most >= 0.75 && !blocked ? 'good' : score / most >= 0.45 ? 'maybe' : 'no'
  return { verdict, score, most }
}
