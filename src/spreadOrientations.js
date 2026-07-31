/** ~1 in 3 cards reversed when picked for a spread. */
export const REVERSAL_PROBABILITY = 1 / 3

/** Assign upright/reversed when cards enter a spread; guarantee at least one reversed. */
export const assignSpreadOrientations = (cards, probability = REVERSAL_PROBABILITY) => {
  if (cards.length === 0) return cards

  const orientations = cards.map(() => Math.random() < probability)
  if (!orientations.some(Boolean)) {
    orientations[Math.floor(Math.random() * orientations.length)] = true
  }

  return cards.map((card, index) => ({
    ...card,
    reversed: orientations[index],
  }))
}
