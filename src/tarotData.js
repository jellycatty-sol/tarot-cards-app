import { MAJOR_BOOK_MEANINGS } from './tarotMajorBook.js'
import { MINOR_BOOK_MEANINGS } from './tarotMinorBook.js'

const MAJOR_ARCANA = [
  {
    name: 'The Fool',
    upright: 'New beginnings, spontaneity, and trusting your path.',
    reversed: 'Impulsive risks, hesitation, or fear of stepping forward.',
    theme: 'innocent dawn traveler at a cliff edge with glowing wings',
  },
  {
    name: 'The Magician',
    upright: 'Focused will, manifestation, and using your gifts skillfully.',
    reversed: 'Manipulation, scattered energy, or untapped potential.',
    theme: 'fae mage channeling elemental power through wand and altar',
  },
  {
    name: 'The High Priestess',
    upright: 'Intuition, mystery, and sacred inner knowing.',
    reversed: 'Blocked intuition, hidden motives, or emotional disconnect.',
    theme: 'moonlit oracle fae between veils and ancient runes',
  },
  {
    name: 'The Empress',
    upright: 'Nurture, fertility, abundance, and natural beauty.',
    reversed: 'Creative drought, overgiving, or disconnection from self-care.',
    theme: 'verdant fae queen among blossoms and wild abundance',
  },
  {
    name: 'The Emperor',
    upright: 'Structure, leadership, boundaries, and protective strength.',
    reversed: 'Rigidity, control issues, or unstable authority.',
    theme: 'regal fae king on a stone throne with antler crown',
  },
  {
    name: 'The Hierophant',
    upright: 'Tradition, mentorship, shared wisdom, and spiritual systems.',
    reversed: 'Rebellion against rules, dogma, or outdated beliefs.',
    theme: 'ancient fae priest in cathedral grove with sacred staff',
  },
  {
    name: 'The Lovers',
    upright: 'Union, values alignment, and heart-centered choices.',
    reversed: 'Disharmony, misalignment, or difficult choices avoided.',
    theme: 'paired fae lovers under starlight and flowering vines',
  },
  {
    name: 'The Chariot',
    upright: 'Momentum, determination, and directed action.',
    reversed: 'Loss of control, conflict, or stalled progress.',
    theme: 'armored fae warrior guiding twin spirit beasts',
  },
  {
    name: 'Strength',
    upright: 'Courage, compassion, and gentle inner power.',
    reversed: 'Self-doubt, anger, or force replacing grace.',
    theme: 'serene fae taming a lion with luminous touch',
  },
  {
    name: 'The Hermit',
    upright: 'Reflection, solitude, and searching for truth.',
    reversed: 'Isolation, avoidance, or refusing inner guidance.',
    theme: 'hooded fae elder carrying lantern through misty woods',
  },
  {
    name: 'Wheel of Fortune',
    upright: 'Cycles, destiny, and turning points.',
    reversed: 'Resistance to change, setbacks, or feeling stuck in loops.',
    theme: 'fae seer beside spinning cosmic wheel in stormlight',
  },
  {
    name: 'Justice',
    upright: 'Truth, accountability, and fair outcomes.',
    reversed: 'Bias, dishonesty, or consequences delayed.',
    theme: 'winged fae judge with scales and silver blade',
  },
  {
    name: 'The Hanged Man',
    upright: 'Surrender, new perspective, and pause with purpose.',
    reversed: 'Stagnation, martyrdom, or resisting needed release.',
    theme: 'ethereal fae suspended from world tree in calm trance',
  },
  {
    name: 'Death',
    upright: 'Transformation, endings, and powerful renewal.',
    reversed: 'Fear of change, clinging to the past, or delayed transition.',
    theme: 'gothic fae reaper amid falling petals and rebirth',
  },
  {
    name: 'Temperance',
    upright: 'Balance, moderation, and harmonious blending.',
    reversed: 'Excess, imbalance, or conflict between extremes.',
    theme: 'angelic fae blending water and fire at twilight',
  },
  {
    name: 'The Devil',
    upright: 'Attachment, temptation, and shadow desires.',
    reversed: 'Breaking chains, reclaiming agency, and release.',
    theme: 'seductive shadow fae with obsidian wings and chains',
  },
  {
    name: 'The Tower',
    upright: 'Sudden upheaval, revelation, and liberation through collapse.',
    reversed: 'Avoided upheaval, delayed truth, or internal turmoil.',
    theme: 'storm-struck crystal tower with fierce elemental fae',
  },
  {
    name: 'The Star',
    upright: 'Hope, healing, and spiritual renewal.',
    reversed: 'Discouragement, disconnection, or faith dimmed.',
    theme: 'radiant fae under starlit sky pouring healing waters',
  },
  {
    name: 'The Moon',
    upright: 'Dreams, intuition, and hidden layers.',
    reversed: 'Confusion clearing, truth emerging, or fear easing.',
    theme: 'silver fae moon priestess in mist with wolves',
  },
  {
    name: 'The Sun',
    upright: 'Joy, vitality, clarity, and success.',
    reversed: 'Temporary clouds, delayed success, or overexposure.',
    theme: 'golden fae dancing in sunbeams over wildflowers',
  },
  {
    name: 'Judgement',
    upright: 'Awakening, reckoning, and life renewal.',
    reversed: 'Self-doubt, avoidance, or resisting your calling.',
    theme: 'trumpeting fae herald over rising ancestral spirits',
  },
  {
    name: 'The World',
    upright: 'Completion, integration, and fulfilled cycles.',
    reversed: 'Unfinished lessons, delays, or lack of closure.',
    theme: 'crowned fae within laurel portal of four elements',
  },
]

const SUIT_STYLES = {
  Wands: {
    core: 'fire-aligned fae, dynamic stance, carved wand or staff, embers and sparks',
    context: 'passion, willpower, initiative, and creative force',
  },
  Cups: {
    core: 'water-aligned fae with crystal chalice, flowing robes, moonlit reflections',
    context: 'emotion, intuition, relationships, and heartfelt expression',
  },
  Swords: {
    core: 'air-aligned fae with elegant blade, wind currents, dramatic storm clouds',
    context: 'mind, truth, conflict, communication, and decisions',
  },
  Pentacles: {
    core: 'earth-aligned fae with engraved pentacle, forests, stone, moss, and roots',
    context: 'material life, body, work, resources, and long-term growth',
  },
}

const MINOR_RANKS = [
  ['Ace', 'New spark', 'Beginnings, potential, and fresh energy.', 'Blocked start or delayed momentum.'],
  ['Two', 'Balance point', 'Partnerships, choices, and finding equilibrium.', 'Tension, indecision, or imbalance.'],
  ['Three', 'Expansion', 'Growth, collaboration, and early results.', 'Misalignment, delays, or scattered effort.'],
  ['Four', 'Foundation', 'Stability, grounding, and consolidation.', 'Stagnation, rigidity, or restlessness.'],
  ['Five', 'Challenge', 'Conflict, disruption, and necessary adaptation.', 'Recovery, reconciliation, or softening conflict.'],
  ['Six', 'Flow', 'Progress, harmony, and meaningful movement.', 'Setbacks, nostalgia traps, or uneven progress.'],
  ['Seven', 'Inner test', 'Strategy, assessment, and conviction under pressure.', 'Doubt, confusion, or weak boundaries.'],
  ['Eight', 'Power in motion', 'Mastery, momentum, and focused action.', 'Restriction, burnout, or loss of direction.'],
  ['Nine', 'Integration', 'Resilience, wisdom, and near completion.', 'Exhaustion, fear, or unresolved strain.'],
  ['Ten', 'Completion', 'Culmination, legacy, and full-cycle lessons.', 'Overload, endings resisted, or unstable closure.'],
  ['Page', 'Messenger', 'Curiosity, study, and fresh perspective.', 'Immaturity, mixed signals, or inexperience.'],
  ['Knight', 'Quest', 'Drive, pursuit, and committed movement.', 'Recklessness, aggression, or stalled mission.'],
  ['Queen', 'Mastery within', 'Embodied wisdom, care, and inner authority.', 'Self-neglect, mood swings, or withheld gifts.'],
  ['King', 'Mastery expressed', 'Leadership, responsibility, and strategic command.', 'Domination, rigidity, or poor judgement.'],
]

const STANDARD_SPREADS = {
  3: [
    {
      key: 'past',
      title: 'Past',
      interpretation:
        'This card reflects the roots of your current story and it may help you today through awareness of what shaped this moment.',
    },
    {
      key: 'present',
      title: 'Present',
      interpretation:
        'This card reflects your current energy and central situation and it may help you today through clarity on what needs your attention now.',
    },
    {
      key: 'future',
      title: 'Future',
      interpretation:
        'This card reflects the direction ahead on your present path and it may help you today through noticing opportunities and what to watch for.',
    },
  ],
  5: [
    {
      key: 'past',
      title: 'Past',
      interpretation:
        'This card reflects the background of your situation and it may help you today through steadier grounding in what came before.',
    },
    {
      key: 'present',
      title: 'Present',
      interpretation:
        'This card reflects the heart of the matter right now and it may help you today through honest focus on what is central.',
    },
    {
      key: 'future',
      title: 'Future',
      interpretation:
        'This card reflects where your path is heading and it may help you today through clearer sight of what follows if things continue as they are.',
    },
    {
      key: 'challenge',
      title: 'Challenge',
      interpretation:
        'This card reflects the tension or obstacle in play and it may help you today through naming what you must work with to grow.',
    },
    {
      key: 'outcome',
      title: 'Likely Outcome',
      interpretation:
        'This card reflects the likely result of your present choices and it may help you today through realistic expectations about how this could land.',
    },
  ],
}

/** 78 = 6 × 13 — six back crops so each slot shows a clearer slice of the artwork. */
export const NUM_BACK_VARIANTS = 6

/**
 * When `true`, the deck is only the 22 Major Arcana (for testing art). Set `false` for full 78 cards.
 */
export const MAJORS_ONLY_DECK = false

export const DECK_SIZE = MAJORS_ONLY_DECK ? MAJOR_ARCANA.length : 78

/**
 * Split the shuffled deck into exactly `picksNeeded` consecutive windows (no extra “sixth” round).
 * First windows use floor(deckSize/picksNeeded) cards; remainder is added to the last window only.
 * Full deck examples: 3-card → 26+26+26; 5-card → 15×4+18 (78). Majors-only 22: 3-card → 7+7+8; 5-card → 4×4+6.
 */
export function pickWindowSliceRange(round, picksNeeded, deckSize = DECK_SIZE) {
  const base = Math.floor(deckSize / picksNeeded)
  const rem = deckSize % picksNeeded
  let start = 0
  for (let r = 0; r < round; r += 1) {
    const len = r === picksNeeded - 1 ? base + rem : base
    start += len
  }
  const length = round === picksNeeded - 1 ? base + rem : base
  return { start, length }
}

export const backVariantIndexForPileIndex = (pileIndex) =>
  Math.floor(Number(pileIndex) % NUM_BACK_VARIANTS)

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

/** Path under public/images/ (may include subfolders). */
export const publicImageUrl = (relativePath) =>
  '/images/' +
  String(relativePath)
    .split('/')
    .filter((s) => s.length)
    .map((seg) => encodeURIComponent(seg))
    .join('/')

const buildPrompt = ({ name, arcana, suit, theme }) => {
  const arcanaStyle =
    arcana === 'major'
      ? 'mythic major arcana portrait'
      : `${suit.toLowerCase()} suit portrait with symbolic prop`
  const suitCore = suit ? SUIT_STYLES[suit].core : 'enchanted symbolic setting'

  return [
    `Tarot card front art for "${name}"`,
    'realistic human-sized fae with beautiful delicate features',
    'gorgeous transparent wings, cinematic fantasy realism, detailed lighting',
    'mix of gothic, pure, seductive, nature, and elemental motifs',
    arcanaStyle,
    suitCore,
    theme,
    'vertical composition, ornate border space, no text, no watermark',
  ].join(', ')
}

export const HIDDEN_BACK_LABEL = 'Fae deck'

/**
 * Major arcana art: public/images/front and public/images/back.
 * Paths are relative to public/images/. Filenames match your exports (including spelling/case).
 */
const MAJOR_LOCAL_ART = {
  'The Fool': { localFrontFile: 'front/the fool.png', localIdentityFile: 'back/the fool backing.png' },
  'The Magician': {
    localFrontFile: 'front/the magician.png',
    localIdentityFile: 'back/the magician backing.png',
  },
  'The High Priestess': {
    localFrontFile: 'front/the high priestess.png',
    localIdentityFile: 'back/the high priestess backing.png',
  },
  'The Empress': {
    localFrontFile: 'front/the empress.png',
    localIdentityFile: 'back/the empress backing.png',
  },
  'The Emperor': {
    localFrontFile: 'front/the emperor.png',
    localIdentityFile: 'back/the emperor backing.png',
  },
  'The Hierophant': {
    localFrontFile: 'front/the hierophant.png',
    localIdentityFile: 'back/the hierophant backing.png',
  },
  'The Lovers': {
    localFrontFile: 'front/the lovers.png',
    localIdentityFile: 'back/the lovers backing.png',
  },
  'The Chariot': {
    localFrontFile: 'front/the chariot.png',
    localIdentityFile: 'back/the chariot backing.png',
  },
  Strength: { localFrontFile: 'front/strength.png', localIdentityFile: 'back/strength backing.png' },
  'The Hermit': {
    localFrontFile: 'front/the hermit.png',
    localIdentityFile: 'back/the hermit backing.png',
  },
  'Wheel of Fortune': {
    localFrontFile: 'front/the wheel of fortune.png',
    localIdentityFile: 'back/the wheel of fortune.png',
  },
  Justice: { localFrontFile: 'front/justice.png', localIdentityFile: 'back/justice backing.png' },
  'The Hanged Man': {
    localFrontFile: 'front/the hanged man.png',
    localIdentityFile: 'back/the hanged man backing.png',
  },
  Death: { localFrontFile: 'front/death.png', localIdentityFile: 'back/death backing.png' },
  Temperance: {
    localFrontFile: 'front/temperance.png',
    localIdentityFile: 'back/temperance backing.png',
  },
  'The Devil': {
    localFrontFile: 'front/the devil.png',
    localIdentityFile: 'back/the devil backing.png',
  },
  'The Tower': {
    localFrontFile: 'front/the tower.png',
    localIdentityFile: 'back/the tower backing.png',
  },
  'The Star': {
    localFrontFile: 'front/the star.png',
    localIdentityFile: 'back/the star backing.png',
  },
  'The Moon': { localFrontFile: 'front/the moon.png', localIdentityFile: 'back/the moon backing.png' },
  'The Sun': { localFrontFile: 'front/the sun.png', localIdentityFile: 'back/the sun backing.png' },
  Judgement: {
    localFrontFile: 'front/judgement.png',
    localIdentityFile: 'back/judgement backing.png',
  },
  'The World': {
    localFrontFile: 'front/the world.png',
    localIdentityFile: 'back/the world backing.png',
  },
}

/** One title/identity back per suit for every minor in that suit — public/images/back/. */
const MINOR_SUIT_IDENTITY_FILE = {
  Wands: 'back/wands backing.png',
  Cups: 'back/cups backing.png',
  Swords: 'back/swords backing.png',
  Pentacles: 'back/pentacles backing.png',
}

/** Matches filenames like front/wands/ace of wands.png, front/cups/10 of cups.png. */
const MINOR_RANK_FILENAME = {
  Ace: 'ace',
  Two: '2',
  Three: '3',
  Four: '4',
  Five: '5',
  Six: '6',
  Seven: '7',
  Eight: '8',
  Nine: '9',
  Ten: '10',
  Page: 'page',
  Knight: 'knight',
  Queen: 'queen',
  King: 'king',
}

const minorFrontRelativePath = (rank, suit) => {
  const folder = suit.toLowerCase()
  return `front/${folder}/${MINOR_RANK_FILENAME[rank]} of ${folder}.png`
}

/** Shared pile / placeholder back — public/images/back/ */
export const HIDDEN_BACK_IMAGE_FILE = 'back/Fae tarot deck initial backing 3goddess.png'

export const hiddenBackImageUrl = publicImageUrl(HIDDEN_BACK_IMAGE_FILE)

export const hiddenBackPrompt =
  'Tarot card back design, mother maiden crone trio portrait in fae style, mystical forest, toadstools, moonlit water, ornate symmetry, no text watermark'

/** Short skimmable keywords for the grimoire panel (majors). */
const MAJOR_KEYWORDS = {
  'The Fool': ['beginnings', 'leap of faith', 'innocence'],
  'The Magician': ['will', 'manifestation', 'skill'],
  'The High Priestess': ['intuition', 'mystery', 'inner knowing'],
  'The Empress': ['nurture', 'abundance', 'creation'],
  'The Emperor': ['structure', 'authority', 'boundaries'],
  'The Hierophant': ['tradition', 'mentorship', 'belief'],
  'The Lovers': ['union', 'values', 'choice'],
  'The Chariot': ['drive', 'victory', 'direction'],
  Strength: ['courage', 'compassion', 'inner power'],
  'The Hermit': ['reflection', 'solitude', 'guidance'],
  'Wheel of Fortune': ['cycles', 'destiny', 'turning point'],
  Justice: ['truth', 'accountability', 'balance'],
  'The Hanged Man': ['surrender', 'perspective', 'pause'],
  Death: ['transformation', 'ending', 'renewal'],
  Temperance: ['balance', 'moderation', 'harmony'],
  'The Devil': ['attachment', 'temptation', 'shadow'],
  'The Tower': ['upheaval', 'revelation', 'liberation'],
  'The Star': ['hope', 'healing', 'renewal'],
  'The Moon': ['dreams', 'illusion', 'intuition'],
  'The Sun': ['joy', 'clarity', 'vitality'],
  Judgement: ['awakening', 'reckoning', 'calling'],
  'The World': ['completion', 'integration', 'fulfillment'],
}

const majorDeckEntries = MAJOR_ARCANA.map((card, index) => ({
  id: `major-${slugify(card.name)}`,
  name: card.name,
  arcana: 'major',
  suit: null,
  rank: index,
  uprightMeaning: card.upright,
  reversedMeaning: card.reversed,
  uprightBook: MAJOR_BOOK_MEANINGS[card.name].uprightBook,
  reversedBook: MAJOR_BOOK_MEANINGS[card.name].reversedBook,
  theme: card.theme,
  prompt: buildPrompt({
    name: card.name,
    arcana: 'major',
    theme: card.theme,
  }),
  keywords: MAJOR_KEYWORDS[card.name] ?? ['major arcana'],
  ...(MAJOR_LOCAL_ART[card.name] || {}),
}))

const minorDeckEntries = Object.keys(SUIT_STYLES).flatMap((suit) =>
  MINOR_RANKS.map(([rank, vibe, upright, reversed], index) => {
    const name = `${rank} of ${suit}`
    return {
      id: `${suit.toLowerCase()}-${slugify(rank)}`,
      name,
      arcana: 'minor',
      suit,
      rank: index + 1,
      uprightMeaning: `${upright} In ${suit}, this speaks to ${SUIT_STYLES[suit].context.toLowerCase()}.`,
      reversedMeaning: `${reversed} In ${suit}, this can signal imbalance around ${SUIT_STYLES[suit].context.toLowerCase()}.`,
      uprightBook: MINOR_BOOK_MEANINGS[name].uprightBook,
      reversedBook: MINOR_BOOK_MEANINGS[name].reversedBook,
      theme: `${vibe}, ${SUIT_STYLES[suit].core}`,
      prompt: buildPrompt({
        name,
        arcana: 'minor',
        suit,
        theme: vibe,
      }),
      keywords: [suit.toLowerCase(), vibe.toLowerCase()],
      localFrontFile: minorFrontRelativePath(rank, suit),
      localIdentityFile: MINOR_SUIT_IDENTITY_FILE[suit],
    }
  }),
)

export const deck = MAJORS_ONLY_DECK ? majorDeckEntries : [...majorDeckEntries, ...minorDeckEntries]

export const spreads = STANDARD_SPREADS
