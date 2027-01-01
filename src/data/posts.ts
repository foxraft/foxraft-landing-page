import type { Scene } from '@/components/kit/picture'

export type Topic = 'Company' | 'Data' | 'Evaluation' | 'Enterprise' | 'Public sector' | 'Research'

/** One article. `body` is a list of parts: a heading with its paragraphs. */
export interface Post {
  slug: string
  title: string
  summary: string
  topic: Topic
  /** Shown as written. */
  date: string
  scene: Scene
  /** Also listed on the research blog. */
  research?: boolean
  body: { heading?: string; text: string[] }[]
}

/** Newest first. The first ones are the large cards on the blog and the homepage. */
export const posts: Post[] = [
  {
    slug: 'why-pilots-stall',
    title: 'Why AI pilots stall, and what the ones that ship do differently',
    summary: 'The model is rarely the problem. The last mile of data, rules and ownership is.',
    topic: 'Enterprise', date: 'January 2027', scene: 'railtunnel',
    body: [
      { text: [
        'Picture a maintenance team at a factory that makes pumps. In spring they try an AI system that reads fault reports and suggests which part to order. On the day of the demonstration it reads forty old reports and gets nearly all of them right. People clap. By autumn nobody uses it, and nobody can say exactly when it stopped.',
        'No one made a bad decision in that story. The system did what it was shown doing. It’s just that a demonstration and a working day ask different questions, and only one of them was ever asked.',
      ] },
      { heading: 'The demonstration is the easy half', text: [
        'A pilot usually begins with the model, because the model is the exciting part. Can it read our reports? Can it understand our part numbers? These are fair questions, and today the answer is often yes, quickly.',
        'But look at what was arranged for that first day. Somebody collected the forty reports by hand. Somebody left out the ones with photographs, or the ones written in two languages. Somebody typed the answer into the ordering system afterward. The pilot worked because three people quietly stood where the missing parts should have been.',
      ] },
      { heading: 'The last mile has three parts', text: [
        'The first is data. Not whether it exists, but whether it arrives, every day, without a favor. In our factory the reports sit in a shared mailbox, and the export that fed the pilot was made once, by someone who has since changed teams.',
        'The second is rules. The maintenance team knows that a part over a certain cost needs a signature, and that one supplier is never used for the older pumps. Nobody mentioned it, because nobody thinks of it as a rule. It’s just how things are. The system learned about it by breaking it.',
        'The third is ownership. When a suggestion is wrong, who hears about it? If the answer is “the project team,” there’s a problem, because projects end. A system without an owner doesn’t fail loudly. It gets a little less right each month, until someone goes back to the spreadsheet.',
      ] },
      { heading: 'What the ones that ship do differently', text: [
        'They turn the order around. Before asking what the model can do, they follow one piece of work from the moment it arrives to the moment it’s finished, and they write down every hand it passes through. For the pump factory, that’s one fault report on one Tuesday, including the phone call nobody admits to making.',
        'Then they build a thin version of the whole path before they build a clever version of any part. One type of fault, one production line, one supplier. The report arrives by itself. The suggestion appears where orders are already made. Someone can refuse it, and the refusal is kept. It’s a much less impressive demonstration. It’s also already a service, just a small one.',
        'Only after that do they widen it, and each step is the same size: another line, another type of fault, another rule that turned out to matter. Nothing has to be rebuilt to go live, because it has been live since the start.',
      ] },
      { heading: 'Choose the owner before the model', text: [
        'If we could ask only one question before a pilot, it would be this: who will be annoyed when this stops working? Find that person. Give them the right to say what good looks like, and to switch the system off. If you can’t find them, the work may not matter enough to automate, and that’s worth learning before you spend anything.',
        'It’s tempting to treat all this as the dull part that comes after the real work. We think it’s the other way around. Models will keep changing, and you’ll probably replace the one you start with. The path, the rules and the owner are what you keep.',
        'So the next time a demonstration goes well, enjoy it. Then ask to see Tuesday.',
      ] },
    ],
  },
  {
    slug: 'definition-of-done',
    title: 'Write the definition of done first',
    summary: 'One sentence, agreed by both sides, saves more time than any tool.',
    topic: 'Company', date: 'January 2027', scene: 'drafting',
    body: [
      { text: [
        'Two people can agree completely on a project and still want different things from it. Usually they find out at the end.',
        'Picture a city permit office. The director wants AI to “speed up permits.” The builder hears that and makes a system that drafts replies in seconds. Six months later the drafts are fast and the permits are as slow as ever, because the waiting was never in the writing. It was in the missing attachments. Both sides did what they said they would. Nobody had written down what done meant.',
      ] },
      { heading: 'One sentence is enough', text: [
        'For that office, the sentence might have been: “Every complete application gets a decision within five working days, and every incomplete one gets a list of what’s missing on the same day.”',
        'It isn’t a clever sentence. It doesn’t mention AI, and that’s a good sign. What it does is make the wrong project impossible to defend. A tool that drafts replies can’t hide behind it. Either the list of missing papers goes out the same day, or it doesn’t.',
      ] },
      { heading: 'What the sentence has to carry', text: [
        'A useful definition names the thing that changes, in words the people doing the work would use. Applications, not “cases processed.” It gives a measure that someone outside the project can check. It says where the edges are, which in this case is the word “complete.” And it says by when.',
        'The edges cause the most discussion, and they deserve it. What counts as complete? Who decides? If an application arrives on Friday at ten to five, is that day one? These feel like small questions until the system is running, and then they are the only questions. It’s far cheaper to argue about them over coffee than over an invoice.',
        'Leave out anything you can’t observe. “Staff feel more confident” may be a fine hope, but it belongs in a conversation, not in the definition. If two honest people could look at the same week and disagree about whether you got there, the sentence isn’t finished.',
      ] },
      { heading: 'Write it while it’s still uncomfortable', text: [
        'The best time to write the sentence is before anyone has fallen in love with a solution. That’s also when it’s hardest, because it forces a choice. The permit office may want speed, fewer complaints and a tidier archive. One of those comes first. The others can have their turn.',
        'Expect the first draft to be wrong. Try it on last month’s work: would it have called a bad week good? If the office could meet the target by marking every difficult application incomplete, add a line that closes that door. Every measure can be gamed, and the people closest to the work can tell you how in about a minute. Ask them.',
      ] },
      { heading: 'What it saves', text: [
        'Once the sentence exists, a surprising number of meetings become short. Should we add a chat window? Does it get the list out the same day? No? Then not now. Is the new model better? Run it against the definition and see. The sentence does the arguing, so people don’t have to.',
        'It also makes stopping respectable. If a phase ends and the sentence is no closer to being true, both sides can see it, and can decide what to do without blame. That’s much harder when the goal was “explore the potential of AI.” Nobody has ever been able to say whether that was finished.',
        'This is how we want to work at Foxraft: agree on the result in plain words, write it down together, and hold each phase up against it. It’s not a method anyone could patent. It’s a sentence on a page, and the willingness to be measured by it.',
        'If you have a project under way right now, try it this afternoon. Ask two people on it to write down what done means, separately. If the sentences match, you’re in good shape. If they don’t, you’ve just had the most useful meeting of the month.',
      ] },
    ],
  },
  {
    slug: 'testing-before-trust',
    title: 'How to test an AI system on cases you already know',
    summary: 'Your own past decisions are the best exam you have.',
    topic: 'Evaluation', date: 'January 2027', scene: 'workshop', research: true,
    body: [
      { text: [
        'Every organization that makes decisions has an exam lying in a drawer. It’s the pile of cases you’ve already settled: the claim that was paid, the shipment that was held, the application that was turned down and later turned out to be fine.',
        'You know how those ended. That makes them the best test you have for a system that wants to make the next one.',
      ] },
      { heading: 'General scores answer someone else’s question', text: [
        'A public benchmark tells you how a model does on public problems. That’s useful for choosing where to begin. It says very little about your returns policy, your part numbers or the strange way your northern branch fills in forms.',
        'Picture a company that insures small boats. It wants a system to sort new claims into three groups: pay, ask for more, send to a specialist. No leaderboard has a row for that. But there’s a shelf of last year’s claims, and every one of them has an ending.',
      ] },
      { heading: 'Build the exam with care', text: [
        'Start with ordinary cases, in about the proportion they really arrive. If you only choose interesting ones, you’ll learn how the system handles surprises and nothing about a normal Monday.',
        'Then add a second pile, chosen for difficulty: the claim with two owners, the photo taken in the dark, the one where your own people disagreed. Keep the piles apart. One average across both would hide exactly what you need to see.',
        'Now the awkward part. Some of your past decisions were wrong. Before you use a case as an answer key, have someone who knows the work look at it again without seeing the old result. Where the two readings differ, you’ve found a question to settle among yourselves, and no software can settle it for you.',
        'Finally, lock some cases away. Anyone improving the system shouldn’t see them, and neither should the system. An exam you’ve practiced on is only a rehearsal.',
      ] },
      { heading: 'Score the mistakes, not just the total', text: [
        'Two systems can get the same number right and be nothing alike. One sends a few simple claims to a specialist, which costs an hour. The other pays a few claims it should have questioned, which costs a good deal more. If your report has one number at the top, both look equal.',
        'So decide what each kind of mistake costs before you look at the results. Doing it afterward is too easy to bend. Then read the wrong answers one at a time. It’s slow, and it’s the most valuable hour in the whole exercise, because mistakes come in families. Five odd failures often turn out to be one missing rule.',
        'Look at how the system fails, too. Saying “I can’t read this date” is a good failure. Inventing the date is a bad one, even on the days it guesses right.',
      ] },
      { heading: 'Then watch it beside real work', text: [
        'Old cases can’t tell you everything. The world moves, forms change, and people begin writing differently once they know a machine is reading. So the next step is to let the system answer live cases without acting on them, while your people decide as usual. Compare at the end of each week. You’ll see whether the exam was honest.',
        'After that, keep the exam. Run it whenever anything changes: a new model, a new rule, a rewritten instruction. Add the cases that caught you out. Over time it becomes a description of your own judgment that you can actually run, and it will outlast any one system you test with it.',
      ] },
      { heading: 'Trust is a record', text: [
        'People sometimes talk about trusting AI as if it were a leap. It shouldn’t be. You don’t trust a new colleague because of their interview. You trust them because you’ve seen their work on things you understand, and you’ve seen what they do when they’re unsure.',
        'A system can earn trust the same way, a little at a time and only for the work it has been tested on. The cases are already in the drawer. Start there.',
      ] },
    ],
  },
  {
    slug: 'environments-not-examples',
    title: 'Agents need places to practice, not just examples',
    summary: 'What changes when a model has to act, and not only answer.',
    topic: 'Data', date: 'January 2027', scene: 'cockpit', research: true,
    body: [
      { text: [
        'You can learn a lot about sailing from a book. You can learn the names of the ropes, the rules about who gives way, and what to do when the wind turns. Then you step into a boat, pull the wrong rope, and the boat does something the book never mentioned.',
        'AI systems that answer questions can get a long way on books. Systems that act need the boat.',
      ] },
      { heading: 'An answer ends, an action continues', text: [
        'When a model answers a question, the matter is closed. The answer is good or it isn’t. Collect enough good ones and you have something worth learning from.',
        'An agent is different. It’s given a goal and a set of tools, and everything it does changes what it sees next. Picture one that rebooks freight when a ship is late. It looks up the sailing, finds a later one, and reserves a place. But the reservation was for the wrong port, so the next screen shows a fee. What now? There’s no example for that moment, because the agent made the moment itself.',
        'That’s the limit of learning from examples alone. They show the path a careful person took. They don’t show the ditch beside it, or how to climb out.',
      ] },
      { heading: 'What a practice place needs', text: [
        'An environment is a copy of a working situation where an agent can try things and nothing real happens. For our freight desk, that means a booking system that behaves like the real one, a set of shipments with realistic trouble in them, and no actual ships.',
        'It needs a way to begin again, in exactly the same state, so two attempts can be compared. It needs consequences that arrive when they’d really arrive. If a wrong booking only shows up as a charge three steps later, the practice place shouldn’t be kind enough to mention it at once.',
        'And it needs a check at the end that looks at the world instead of the words. Agents are good at reporting success. “The shipment has been rebooked” is a sentence. Whether there’s a booking, on the right ship, to the right port, is a fact. Check the fact.',
      ] },
      { heading: 'Realism lives in the boring details', text: [
        'It’s tempting to build a tidy practice world: clean records, quick responses, one right way to do each task. An agent will do well in it and then fall over at work, where the customer’s name is spelled two ways and the system logs you out at lunch.',
        'The useful details come from people who do the job. Ask the freight clerk what went wrong last week and you’ll get a better task than any designer would invent. Two records for the same company. A note in the comments field that overrides everything above it. A request that should be refused, politely, because it isn’t allowed.',
        'That last kind matters a great deal. If every task can be completed, an agent learns that finishing is always right. Some of the best practice ends with stopping and asking.',
      ] },
      { heading: 'The check is the hard part', text: [
        'Anything you reward, you’ll get more of, including the parts you didn’t intend. If the check only looks for a booking, an agent may learn to book anything. If it only counts steps, the agent may hurry past the warning. Writing a good check means thinking like someone looking for a shortcut, then closing it, then looking again.',
        'That’s why we think of an environment as a piece of engineering and not a pile of data. It has to be tested, repaired and kept up to date as the real system changes. It also lasts. Examples describe how work was done on one day. A good practice place can set tomorrow’s problem as well.',
      ] },
      { heading: 'Both, in the right order', text: [
        'None of this makes examples useless. Nobody should step into a boat without knowing which end is the front. Examples teach the language of a job, its manners and its ordinary path. Practice teaches what happens next.',
        'So before giving an agent access to something real, ask where it has practiced, what went wrong there, and who decided what counted as success. If the answer is that it has read a great deal, keep it on the shore a little longer.',
      ] },
    ],
  },
  {
    slug: 'people-in-the-loop',
    title: 'Where a person belongs in the loop',
    summary: 'Review everything and nothing improves. Review nothing and nobody trusts it.',
    topic: 'Research', date: 'January 2027', scene: 'loom', research: true,
    body: [
      { text: [
        '“Don’t worry, there’s a human in the loop.” It’s meant to be reassuring. It should make you ask which human, which loop, and what they’re able to do about it.',
        'Picture a hospital that uses a system to sort referral letters by urgency. A nurse approves each one before it goes on. There are two hundred a day. For the first week she reads them all. By the third she’s reading the top line. By the sixth she’s clicking, and the hospital has a system that nobody checks and a record that says everybody did.',
      ] },
      { heading: 'Reviewing everything teaches nothing', text: [
        'The nurse isn’t careless. She’s been given a task that people are bad at: watching something that’s nearly always right, for the moment when it isn’t. Attention fades when it’s never rewarded. And since her click is the same whether she read the letter or not, nothing in the process can tell the difference.',
        'There’s a quieter cost. If every letter needs her approval, the work is no faster than before. If her corrections are not kept anywhere, the system is no wiser either. It makes the same mistake next month and she fixes it again, if she notices.',
      ] },
      { heading: 'Reviewing nothing isn’t the answer', text: [
        'The opposite is tempting, especially after a good month. Take the person out and let it run. But then the first serious mistake has no one near it. Nobody knows how long it’s been happening, nobody has practiced stepping in, and the whole system gets switched off, including all the parts that worked.',
        'So the useful question isn’t whether there’s a person. It’s where a person makes the biggest difference, and the answer is rarely “everywhere” or “at the end.”',
      ] },
      { heading: 'Three places worth standing', text: [
        'The first is where a mistake can’t be undone. Moving a letter up the list is easy to reverse. Sending a patient home isn’t. Sort actions by how hard they’d be to take back, and put people at the hard end, even if the system has never been wrong there.',
        'The second is where the system is unsure, or the case is unlike the ones it was tested on. This only works if doubt is visible. A system that says “this letter mentions two patients, and I don’t know which one it’s about” has handed a person a real question. One that shows a green tick on everything has handed them a chore.',
        'The third is a sample of the easy ones. Pick some at random from the pile that went straight through, and read them properly. It’s the only way to find the mistakes the system was sure about, and those are the ones that grow.',
      ] },
      { heading: 'Give them something to decide with', text: [
        'A review is only as good as what the reviewer can see. Show the letter next to the suggestion, with the lines that led to it marked. Say what will happen if she agrees. Make disagreeing as easy as agreeing, because if “no” opens a form with nine fields, you’ve already chosen for her.',
        'Then use what she says. A correction should change something: a rule, a test case, the line between what passes and what’s checked. When people see their “no” make a difference, they keep saying it.',
        'And give them time. If someone is responsible for twenty hard letters instead of two hundred mixed ones, their day should have room for twenty hard letters. Judgment doesn’t fit in the gaps between other tasks.',
      ] },
      { heading: 'The loop should move', text: [
        'Where a person stands isn’t settled once. In the beginning, checking nearly everything makes sense, because you’re learning what the system gets wrong. As the record grows, you step back from the kinds of work it handles well, one kind at a time, and you write down why. When something changes, such as a new form, a new clinic or a new model, you step forward again.',
        'That’s our view of a person in the loop: not a safety sticker at the end, but a position chosen on purpose, with something to see, something to decide and the power to change what happens next.',
      ] },
    ],
  },
  {
    slug: 'public-services',
    title: 'What public services should ask before buying AI',
    summary: 'Eight questions that separate a demonstration from a service.',
    topic: 'Public sector', date: 'January 2027', scene: 'capitol',
    body: [
      { text: [
        'A demonstration shows what a system can do on its best day. A public service has to work for everyone, on the worst day, and explain itself afterward.',
        'Picture a town that wants help answering requests for housing support. The vendor’s demonstration is excellent. Before anyone signs, here are eight questions we think the town should ask. None of them is technical, and a good supplier will be glad to hear every one.',
      ] },
      { heading: '1. Which decision does this change?', text: [
        '“It uses AI to help with housing” isn’t an answer. “It checks that an application has the papers we need, and tells the person what’s missing” is. If nobody can name the step, the town is buying a capability and will have to go looking for a use.',
      ] },
      { heading: '2. What happens to someone it gets wrong?', text: [
        'Every system makes mistakes, so follow one through. A family is told a paper is missing when it isn’t. Who finds out? How long does it take? Do they lose their place in line? If the supplier talks about how rarely that happens, ask again. The question was about the family.',
      ] },
      { heading: '3. Can we explain the result to the person it’s about?', text: [
        'Not to an engineer. To the person at the counter, in ordinary words, and in the letter they take home. “The system decided” is not a reason. If a result can’t be explained, it shouldn’t be used to refuse anybody anything.',
      ] },
      { heading: '4. Who does it leave out?', text: [
        'Ask about the person who writes by hand, the one who doesn’t speak the main language well, the one without a phone, and the one whose name doesn’t fit the box. Ask to see the system tried on cases like theirs. And make sure there’s another way in that’s just as good, not a slower line for people the software finds difficult.',
      ] },
      { heading: '5. Has it been tested on our cases?', text: [
        'A system that works in another town has learned another town. Take applications that were settled last year, remove what identifies people, and see what it does with them. Decide beforehand what would count as good enough. Let the staff who handle these requests choose the difficult ones, because they remember them.',
      ] },
      { heading: '6. Where does the information go?', text: [
        'Who can see it? Where is it kept, and for how long? Is it used to improve something sold to others? These belong in the agreement, in plain language, before the first record is shared. People don’t choose to give a housing office their details in the way they choose an app. They have to, and that raises the bar.',
      ] },
      { heading: '7. Who can switch it off?', text: [
        'There should be a named person inside the town, not at the supplier, who can stop it on a Tuesday afternoon without asking permission. There should also be a way to carry on without it the same afternoon. Practice that once before launch. A switch nobody has ever tried is only a drawing of a switch.',
      ] },
      { heading: '8. What do we keep if we leave?', text: [
        'Contracts end. Ask what the town walks away with: its records, the rules it wrote, the test cases, the history of what was decided and why. Ask what form they come in, and whether another supplier could pick them up. The cost of leaving is easiest to agree on while everyone is still being polite.',
      ] },
      { heading: 'What good answers sound like', text: [
        'Good answers are specific, and some of them are “we don’t know yet, and here’s how we’d find out.” Be more careful with a supplier who has a smooth reply to all eight than with one who stops to think at number four.',
        'Notice, too, how few of these questions are really about AI. They’re what a town should ask about anything that stands between people and the help they’re entitled to. AI makes them more urgent, because it can repeat a small unfairness many times before lunch.',
        'Ask them early, write down the answers, and publish what you can. A demonstration has to impress the room. A service has to answer to the town.',
      ] },
    ],
  },
]

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug)!

/** At a calm pace of 200 words a minute. */
export const minutesToRead = (post: Post) => Math.max(1, Math.round(post.body.flatMap(({ text }) => text).join(' ').split(' ').length / 200))
