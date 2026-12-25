export interface Question {
  q: string
  a: string
  /** Other words people use for this. */
  words: string
}

export const questions: Question[] = [
  {
    q: 'What if the AI gets it wrong?',
    a: 'It will, sometimes. Every result is checked against the list we agreed before the job started. One that misses the list isn’t on your bill.',
    words: 'mistake error wrong bad quality accuracy hallucinate fail trust reliable',
  },
  {
    q: 'What does it cost?',
    a: 'It depends on the job, so we price each one after seeing real examples of your work. You get one price per result, agreed before anything runs. Our cost tool shows what each one costs you today, so you have something to compare it with.',
    words: 'price pricing cost charge fee expensive cheap quote budget money much pay',
  },
  {
    q: 'Who decides if a result is good enough?',
    a: 'You do, using the list we wrote together. It’s written before the job starts, so nobody has to argue about it afterwards.',
    words: 'accept reject approve standard decide judge check criteria good enough',
  },
  {
    q: 'Do people see my work, or only AI?',
    a: 'Both. AI does the bulk. People take the ones it isn’t sure about, and they check samples of the rest.',
    words: 'human person people staff ai robot review who',
  },
  {
    q: 'What happens to our data?',
    a: 'We agree that in writing before you send anything: what we need, who can see it, where it’s kept and when it’s deleted. For the first batch, you can take names and private details out.',
    words: 'data privacy security private safe gdpr confidential store delete secret nda',
  },
  {
    q: 'Do we have to change our software?',
    a: 'Usually not. Work can arrive by email, shared folder or export, and go back the same way. If a direct connection would help, we’ll say so.',
    words: 'software system integrate integration connect tools api setup install switch',
  },
  {
    q: 'How do we start?',
    a: 'Send one sentence about the work. We’ll ask for a few real examples, write the list of what counts as done with you, then run a small batch so you can see results before the full job.',
    words: 'start begin first step onboarding trial pilot test sample batch how',
  },
  {
    q: 'Which jobs do you turn down?',
    a: 'Jobs where nobody can say what “done” looks like. Jobs where one wrong answer could hurt someone. And final decisions about people, such as who to hire.',
    words: 'refuse no turn down not fit limits cannot legal medical hiring reject',
  },
  {
    q: 'What’s the difference between a result and an outcome?',
    a: 'A result is a finished piece of work, like one matched invoice. An outcome is a number that moves, like fewer late payments. You can pay for either.',
    words: 'result outcome difference raas oaas service model kpi target',
  },
  {
    q: 'Can we own the system instead?',
    a: 'Yes. We can build it for you, test it against your standard and hand it over. Your team runs it from there.',
    words: 'own build custom buy code hand over internal in-house team',
  },
]
