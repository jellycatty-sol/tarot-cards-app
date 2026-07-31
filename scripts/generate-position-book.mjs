/**
 * Generates unique per-card, per-position grimoire text for every card in the deck.
 * Run: node scripts/generate-position-book.mjs
 */
import { writeFileSync } from 'fs'
import { deck } from '../src/tarotData.js'

const POSITIONS = {
  past: {
    title: 'Past',
    openers: [
      'In the Past seat, {name} describes the soil your story grew from',
      'As background, {name} names what was already in motion before this reading',
      'The Past position with {name} points to earlier choices, moods, or forces that still echo',
      'Looking back, {name} highlights the chapter that set the tone you are living inside now',
      'Where Past is concerned, {name} marks the hinge that turned you toward this moment',
    ],
    closers: [
      'Notice what you normalized then—it may explain why the present feels familiar or heavy.',
      'This is less about blame than about seeing which old pattern is still riding with you.',
      'Let the memory be specific: a person, a promise, a fear, or a leap you once took.',
      'The roots are not destiny, but they are real; name them and you gain leverage today.',
      'What began here may be finished, or it may still be asking for honest acknowledgment.',
    ],
  },
  present: {
    title: 'Present',
    openers: [
      'In the Present, {name} is the live wire in the room',
      'Right now, {name} names the center of your attention whether you welcome it or not',
      'The Present position with {name} says this energy is active—not background noise',
      'As the heart of the matter, {name} shows what wants handling in the open',
      'Here and now, {name} is the face of your situation',
    ],
    closers: [
      'Do not rush to fix; first admit what is true about how you feel and what you are doing.',
      'This card in Present often asks for one honest conversation or one clear boundary.',
      'Small alignment beats dramatic overhaul: match action to what the card actually symbolizes.',
      'If you have been avoiding something, Present is where the avoidance becomes visible.',
      'Treat this as the mood you are broadcasting—others may already be responding to it.',
    ],
  },
  future: {
    title: 'Future',
    openers: [
      'In Future, {name} sketches the direction you are trending toward on your current path',
      'The Future seat with {name} is not a guarantee—it is the trajectory if things continue as they are',
      'Ahead, {name} suggests what may ripen if you keep feeding the same habits and hopes',
      'As what lies forward, {name} opens the next chapter still being written',
      'Future with {name} points to the horizon line you are walking toward',
    ],
    closers: [
      'You can still steer; Future shows the default ending, not the only one.',
      'Watch for the first small sign of this theme appearing— that is your cue to choose consciously.',
      'If this future pleases you, strengthen what supports it; if not, change the input now.',
      'Let the image be concrete: an offer, a parting, a test, or a door you will soon face.',
      'The path is bendable when you see it early enough to meet it on your terms.',
    ],
  },
  challenge: {
    title: 'Challenge',
    openers: [
      'As Challenge, {name} names the friction you must work with rather than dodge',
      'The Challenge position with {name} shows where growth costs something real',
      'Here {name} is the knot in the thread—not punishment, but the lesson that demands attention',
      'Challenge with {name} marks the obstacle that also carries instruction',
      'In the Challenge seat, {name} exposes the tension that will not resolve by ignoring it',
    ],
    closers: [
      'Meet this directly and it shrinks; perform around it and it grows.',
      'The challenge is often internal even when it looks external: pride, fear, appetite, or fatigue.',
      'Ask what skill this card is trying to teach—you may already possess the antidote.',
      'This is the place where honesty saves you from repeating an old mistake.',
      'Work with the challenge instead of against it and the spread gains coherence.',
    ],
  },
  outcome: {
    title: 'Likely Outcome',
    openers: [
      'As Likely Outcome, {name} suggests how the matter may land if the present course holds',
      'In the Outcome seat, {name} weighs what follows the choices already in motion',
      'Likely Outcome with {name} is the aftertaste of the story—what remains when the dust settles',
      'Here {name} points to the probable result, not the ideal one you might prefer',
      'Outcome with {name} names the harvest you are actually planting toward',
    ],
    closers: [
      'Outcomes shift when behavior shifts; read this as the current landing strip, not fate sealed.',
      'Notice whether this ending feels nourishing, sobering, or mixed—that honesty matters.',
      'If the outcome unsettles you, trace back to Present and Challenge for the lever to pull.',
      'Let this be practical: what you will have, feel, or need to face when the question resolves.',
      'Receive the outcome as information, then decide whether you want to keep paying its price.',
    ],
  },
}

const hash = (str) => {
  let h = 0
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) | 0
  return Math.abs(h)
}

const pick = (arr, seed) => arr[seed % arr.length]

const middleFor = (card) => {
  const theme = card.theme.replace(/\s+/g, ' ').trim()
  const kw = card.keywords?.slice(0, 2).join(' and ') || 'its suit themes'
  const bits = [
    `woven through ${theme}`,
    `touching ${kw}`,
    `in the language of ${card.arcana === 'major' ? 'a major turning point' : card.suit}`,
    `carrying the mood of ${card.uprightMeaning.split('.')[0].toLowerCase()}`,
    `echoing ${theme.split(',')[0]}`,
  ]
  return pick(bits, hash(card.name + theme))
}

const entryFor = (card, key) => {
  const pos = POSITIONS[key]
  const seed = hash(`${card.name}:${key}`)
  const opener = pick(pos.openers, seed).replaceAll('{name}', card.name)
  const middle = middleFor(card)
  const closer = pick(pos.closers, seed >> 3)
  return `${opener}, ${middle}. ${closer}`
}

const book = {}
for (const card of deck) {
  book[card.name] = {}
  for (const key of Object.keys(POSITIONS)) {
    book[card.name][key] = entryFor(card, key)
  }
}

const body = `/** Auto-generated by scripts/generate-position-book.mjs — do not edit by hand. */\nexport const POSITION_BOOK = ${JSON.stringify(book, null, 2)}\n`
writeFileSync(new URL('../src/tarotPositionBook.data.js', import.meta.url), body)
console.log(`Wrote ${deck.length} cards × ${Object.keys(POSITIONS).length} positions`)
