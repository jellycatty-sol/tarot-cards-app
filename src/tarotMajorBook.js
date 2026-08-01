/**
 * Major arcana — grimoire panel text.
 *
 * Divinatory senses follow A. E. Waite, *The Pictorial Key to the Tarot* (1911),
 * Part III §3 “The Greater Arcana and their Divinatory Meanings” — public domain.
 * Wording here is paraphrased into simpler modern English; the ideas are Waite’s.
 * https://www.sacred-texts.com/tarot/pkt/pkt0303.htm
 */
export const MAJOR_BOOK_MEANINGS = {
  'The Fool': {
    uprightBook: `Traditionally, readings for the Fool are severe: folly, mania, extravagance, intoxication, delirium, frenzy, and exposure or betrayal (“bewrayment”). In plain terms, the card warns of being carried away—by mood, appetite, or fantasy—so that judgment slips. It is the spirit of adventure turned reckless, or enthusiasm without ground.`,
    reversedBook: `Reversed, traditionally, negligence, absence, scattering resources too thin, carelessness, apathy, emptiness (“nullity”), and vanity. The sense is disengagement or slackness where care was owed, or ego with no real substance behind it.`,
  },
  'The Magician': {
    uprightBook: `Traditionally, this card names skill, diplomacy, tact, and subtle dealing; tradition also allows sickness, pain, loss, disaster, and traps set by enemies, together with self-confidence and will. The card may stand for the querent when the querent is male. So it is clever handling under pressure—yet not free of risk or opposition.`,
    reversedBook: `Reversed, traditionally, the physician or magus, mental distress (“mental disease”), disgrace, and inner disquiet. The same powers of mind and speech are twisted: healing becomes harm, confidence becomes disorder.`,
  },
  'The High Priestess': {
    uprightBook: `Traditionally, secrets, what is still hidden, the future not yet shown; silence and holding fast; mystery, wisdom, and study. For a male querent, a woman who matters; for a female querent, the querent herself. The card is depth that has not spoken.`,
    reversedBook: `Reversed: passion—moral or bodily heat—conceit, and surface knowledge mistaken for depth. What should be still becomes noisy; intuition is confused with drama.`,
  },
  'The Empress': {
    uprightBook: `Traditionally, fruitfulness, action, initiative, length of days; the unknown or concealed; also difficulty, doubt, and ignorance. So growth and life-force, but with patches of uncertainty or what is not yet understood.`,
    reversedBook: `Reversed, traditionally, light, truth, unraveling of tangled matters, and public joy; another traditional reading is vacillation. Truth breaks through—or the mind cannot hold a steady course.`,
  },
  'The Emperor': {
    uprightBook: `Traditionally, stability, power, protection, and bringing things to realization; a great person; help, reason, and conviction; also authority and will. This is order that can shelter and decide.`,
    reversedBook: `Reversed: kindness, compassion, credit, and (tradition adds) confusion to enemies, obstruction, and immaturity. Strength may soften—or rigid power wobbles into weakness.`,
  },
  'The Hierophant': {
    uprightBook: `Traditionally, marriage, alliance, bondage, or service; by another count, mercy and goodness, inspiration, and the man the querent turns to for counsel. Institutions, vows, and teaching that tie or support.`,
    reversedBook: `Reversed: society, good understanding, concord, excessive kindness, weakness. The social and moral frame may be too loose—or kindness without backbone.`,
  },
  'The Lovers': {
    uprightBook: `Traditionally, attraction, love, beauty, trials overcome. Plainly, choice and union when something real has been earned.`,
    reversedBook: `Reversed: failure and foolish plans; another account adds frustrated marriage and crossed purposes of many kinds.`,
  },
  'The Chariot': {
    uprightBook: `Traditionally, help from above, providence; also war, triumph, arrogance, vengeance, and trouble. Victory rides with conflict and cost.`,
    reversedBook: `Reversed: riot, quarrel, dispute, lawsuit, defeat. The chariot overturns into strife or loss.`,
  },
  Strength: {
    uprightBook: `Traditionally, this trump is Fortitude: power, energy, action, courage, magnanimity, and full success with honors. It is force guided and completed, not merely raw aggression.`,
    reversedBook: `Reversed: despotism, abuse of power, weakness, discord, sometimes disgrace. Courage becomes cruelty or collapse.`,
  },
  'The Hermit': {
    uprightBook: `Traditionally, prudence and careful judgment; tradition also names treason, concealment, roguery, and corruption. The hermit’s lamp lights both wisdom and hiding.`,
    reversedBook: `Reversed: concealment, disguise, policy, fear, and caution without reason. Secrecy for its own sake, or fear dressed as prudence.`,
  },
  'Wheel of Fortune': {
    uprightBook: `Traditionally, destiny, fortune, success, rise, luck, happiness. The turn of circumstances beyond one’s small control.`,
    reversedBook: `Reversed: increase, abundance, excess. Even good fortune may pile up past what can be wisely used.`,
  },
  Justice: {
    uprightBook: `Traditionally, fairness, rightness, honesty, executive power; the deserving side wins in law. Cause and effect in the open.`,
    reversedBook: `Reversed: law in every department, legal tangles, bigotry, bias, harshness beyond what is fair.`,
  },
  'The Hanged Man': {
    uprightBook: `Traditionally, wisdom, care, discernment, trials, sacrifice, intuition, divination, prophecy. The pause that teaches.`,
    reversedBook: `Reversed: selfishness, the crowd, the body politic—mass opinion or stalemate instead of personal surrender.`,
  },
  Death: {
    uprightBook: `Traditionally, end, mortality, destruction, corruption; for a man, loss of a benefactor; for a woman, many oppositions; for a maid, failed marriage hopes. The close of a chapter, plainly.`,
    reversedBook: `Reversed: inertia, sleep, numbness, turning to stone, walking in one’s sleep; hope cut off. Life on hold, or refusal to let the old die.`,
  },
  Temperance: {
    uprightBook: `Traditionally, economy, moderation, thrift, management, fitting things together. Measured use of what you have.`,
    reversedBook: `Reversed: matters of churches, religions, sects, clergy—sometimes even the priest who will marry the querent; also disunion, bad combinations, interests pulling apart.`,
  },
  'The Devil': {
    uprightBook: `Traditionally, ravage, violence, vehemence, great effort, force, fate; what is foreordained yet not therefore good. Passion and fatality, not mere “evil” as a cartoon.`,
    reversedBook: `Reversed: evil fate (in a petty key), weakness, smallness, blindness. The chain tightens in meaner ways.`,
  },
  'The Tower': {
    uprightBook: `Traditionally, misery, distress, want, adversity, calamity, disgrace, deception, ruin—especially sudden catastrophe not foreseen.`,
    reversedBook: `Reversed: by one account, the same in a lesser degree; also oppression, imprisonment, tyranny.`,
  },
  'The Star': {
    uprightBook: `Traditionally, two lines are given: loss, theft, privation, abandonment—or hope and bright prospects. The card carries both wound and the wish for healing; readers weigh which fits the question.`,
    reversedBook: `Reversed: arrogance, haughtiness, impotence. Hope turns stiff or prideful, or drains away.`,
  },
  'The Moon': {
    uprightBook: `Traditionally, hidden enemies, danger, slander, darkness, terror, deception, occult forces, error. The night road where shapes are uncertain.`,
    reversedBook: `Reversed: instability, changeability, silence, and lesser degrees of deception and error. The fog lifts a little—or shifts.`,
  },
  'The Sun': {
    uprightBook: `Traditionally, material happiness, fortunate marriage, contentment. Warmth and plain good in the visible world.`,
    reversedBook: `Reversed: the same meanings, but in a lesser degree. Joy present, yet not at full strength.`,
  },
  Judgement: {
    uprightBook: `Traditionally, change of position, renewal, outcome; another account adds total loss through lawsuit. Awakening and consequence—sometimes harsh.`,
    reversedBook: `Reversed: weakness, faint-heartedness, simplicity; also deliberation, decision, sentence. Either too soft to act, or the final word delayed or pronounced.`,
  },
  'The World': {
    uprightBook: `Traditionally, assured success, recompense, voyage, route, emigration, flight, change of place. Completion that moves you forward.`,
    reversedBook: `Reversed: inertia, fixity, stagnation, permanence when movement is needed. The cycle refuses to turn.`,
  },
}
