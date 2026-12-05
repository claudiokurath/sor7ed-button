export const animalKeys = ['bear', 'magpie', 'possum', 'squirrel'] as const
export type AnimalKey = typeof animalKeys[number]

type Question = { text: string; choices: readonly (readonly [string, AnimalKey])[] }
export const questions: readonly Question[] = [
  { text: 'A big task lands on your to-do list. What happens first?', choices: [
    ['I wait until I feel ready to tackle it.', 'bear'],
    ['I spot something interesting and wander off.', 'magpie'],
    ['I feel overwhelmed and do nothing.', 'possum'],
    ['I organize everything except the actual task.', 'squirrel'],
  ] },
  { text: "Your deadline is tomorrow. What's your strategy?", choices: [
    ['Trust that inspiration will arrive any minute.', 'bear'],
    ['Follow a quick detour that somehow takes two hours.', 'magpie'],
    ['Avoid looking at the deadline altogether.', 'possum'],
    ['Answer emails and tidy my workspace at top speed.', 'squirrel'],
  ] },
  { text: 'Which sentence sounds most like you?', choices: [
    ["I'll start when the timing is right.", 'bear'],
    ["Ooh, what's that?", 'magpie'],
    ["If I don't think about it, maybe it'll go away.", 'possum'],
    ["I've been busy all day. What did I actually finish?", 'squirrel'],
  ] },
  { text: 'You finally sit down to work. What pulls you away?', choices: [
    ['The feeling that I need a better plan or mood first.', 'bear'],
    ['A notification, a link, or a fascinating new idea.', 'magpie'],
    ['Not knowing where to begin.', 'possum'],
    ['A smaller task that suddenly feels urgent.', 'squirrel'],
  ] },
  { text: 'Pick your procrastination habitat.', choices: [
    ['A cozy den, waiting for perfect conditions.', 'bear'],
    ['A nest full of half-finished, shiny projects.', 'magpie'],
    ['A quiet hiding spot, away from the scary task.', 'possum'],
    ['A very tidy tree full of neatly sorted acorns.', 'squirrel'],
  ] },
  { text: 'What would help you get moving?', choices: [
    ['Permission to start imperfectly.', 'bear'],
    ['Fewer distractions and one clear target.', 'magpie'],
    ['A tiny, non-scary first step.', 'possum'],
    ['A reminder of what actually matters today.', 'squirrel'],
  ] },
]

export const animals = {
  bear: {
    icon: '🐻', shortName: 'Bear', name: 'The Hibernating Bear',
    tagline: 'Waits for the perfect moment.',
    description: 'You like to feel prepared before you begin. But the perfect mood, plan, or moment can be a little too comfortable to wait for.',
    tip: "Set a timer for five minutes and make a deliberately imperfect start. Your first draft doesn't have to be your final one.",
  },
  magpie: {
    icon: '🐦‍⬛', shortName: 'Magpie', name: 'The Magpie',
    tagline: 'Distracted by shiny side quests.',
    description: 'Your curiosity can take you to interesting places, but every new idea can become a detour. Before you know it, your original task is somewhere in the nest.',
    tip: 'Write distracting ideas on a “later” list, then give your main task 15 distraction-free minutes.',
  },
  possum: {
    icon: '🐾', shortName: 'Possum', name: 'The Possum',
    tagline: 'Freezes and plays dead.',
    description: "When a task feels too big or uncertain, your instinct may be to pause and hide. That doesn't make you lazy; a smaller first step might help.",
    tip: 'Shrink the task until the first step feels manageable: open the document, write one sentence, or ask someone for help.',
  },
  squirrel: {
    icon: '🐿️', shortName: 'Squirrel', name: 'The Squirrel',
    tagline: 'Busy, but on the wrong thing.',
    description: "You're getting things done, just not always the thing that matters most. Small tasks feel satisfying, while the big one stays tucked away.",
    tip: 'Choose one important task and spend ten minutes on it before checking off the easier stuff.',
  },
} satisfies Record<AnimalKey, { icon: string; shortName: string; name: string; tagline: string; description: string; tip: string }>

/** A playful vote count; ties follow the earliest selected tied animal. */
export function scoreAnimals(answers: readonly AnimalKey[]) {
  if (answers.length !== questions.length || answers.some(answer => !animalKeys.includes(answer))) {
    throw new Error('Choose an answer for all six questions first.')
  }
  const counts: Record<AnimalKey, number> = { bear: 0, magpie: 0, possum: 0, squirrel: 0 }
  for (const answer of answers) counts[answer]++
  const highest = Math.max(...Object.values(counts))
  const tied = animalKeys.filter(key => counts[key] === highest)
  const winner = answers.find(answer => tied.includes(answer))!
  return { counts, tied, winner }
}
