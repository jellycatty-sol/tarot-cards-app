import { describe, it, expect, vi } from 'vitest'
import { deck } from './tarotData.js'
import { assignSpreadOrientations } from './spreadOrientations.js'

describe('assignSpreadOrientations', () => {
  it('marks at least one card reversed in a spread', () => {
    const cards = deck.slice(0, 3).map((card, index) => ({
      ...card,
      spreadSlot: { key: `slot-${index}`, title: `Slot ${index + 1}` },
    }))

    vi.spyOn(Math, 'random').mockReturnValue(0.99)

    const oriented = assignSpreadOrientations(cards, 0.25)
    expect(oriented.some((card) => card.reversed)).toBe(true)
    expect(oriented.filter((card) => card.reversed).length).toBe(1)

    vi.restoreAllMocks()
  })

  it('can mark multiple cards reversed when random allows', () => {
    const cards = deck.slice(0, 5).map((card, index) => ({
      ...card,
      spreadSlot: { key: `slot-${index}`, title: `Slot ${index + 1}` },
    }))

    let n = 0
    vi.spyOn(Math, 'random').mockImplementation(() => {
      n += 1
      return n % 2 === 0 ? 0.1 : 0.9
    })

    const oriented = assignSpreadOrientations(cards, 0.5)
    expect(oriented.filter((card) => card.reversed).length).toBeGreaterThan(1)

    vi.restoreAllMocks()
  })
})
