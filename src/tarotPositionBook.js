import { POSITION_BOOK } from './tarotPositionBook.data.js'

export const SPREAD_POSITION_KEYS = ['past', 'present', 'future', 'challenge', 'outcome']

/** Unique grimoire text for this card in this spread seat (past, present, future, challenge, outcome). */
export const positionBookFor = (cardName, positionKey) => {
  const cardEntry = POSITION_BOOK[cardName]
  const text = cardEntry?.[positionKey]
  if (!text) {
    throw new Error(`Missing position book entry for "${cardName}" in "${positionKey}"`)
  }
  return text
}
