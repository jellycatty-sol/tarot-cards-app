/**
 * Grimoire copy helpers — upright/reversed sections combine book text with
 * how the card's rank/name and suit (or major-arcana role) fit together.
 */

const majorRoleMeaning = (card, reversed) => {
  const gloss = reversed ? card.reversedMeaning : card.uprightMeaning
  return `${gloss} As a Major Arcana card, ${card.name} belongs to life's larger patterns—a chapter heading rather than a passing detail.`
}

/** Second paragraph: rank/name + suit (or major arcana group) in relation to each other. */
export const rankSuitRoleFor = (card, reversed = false) => {
  if (card.arcana === 'major') return majorRoleMeaning(card, reversed)
  return reversed ? card.reversedMeaning : card.uprightMeaning
}

export const orientationBookFor = (card, reversed = false) =>
  reversed ? card.reversedBook : card.uprightBook
