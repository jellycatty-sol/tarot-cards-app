import { describe, it, expect } from 'vitest'
import { deck } from './tarotData.js'
import { POSITION_BOOK } from './tarotPositionBook.data.js'
import { positionBookFor, SPREAD_POSITION_KEYS } from './tarotPositionBook.js'

describe('tarotPositionBook', () => {
  it('has a unique entry for every card in every spread position', () => {
    for (const card of deck) {
      for (const key of SPREAD_POSITION_KEYS) {
        expect(POSITION_BOOK[card.name]?.[key], `${card.name} / ${key}`).toBeTruthy()
        expect(positionBookFor(card.name, key)).toBe(POSITION_BOOK[card.name][key])
      }
    }
  })

  it('does not reuse the old templated position wording', () => {
    const sample = positionBookFor('Nine of Cups', 'outcome')
    expect(sample).not.toMatch(/This card reflects/)
    expect(sample).not.toMatch(/it may help you today through/)
    expect(sample).toMatch(/Nine of Cups/)
  })
})
