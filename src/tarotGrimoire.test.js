import { describe, it, expect } from 'vitest'
import { deck } from './tarotData.js'
import { orientationBookFor, rankSuitRoleFor } from './tarotGrimoire.js'

describe('tarotGrimoire', () => {
  it('combines book text with rank/suit role for minors', () => {
    const ace = deck.find((c) => c.name === 'Ace of Pentacles')
    expect(orientationBookFor(ace, false)).toBe(ace.uprightBook)
    expect(rankSuitRoleFor(ace, false)).toMatch(/Pentacles/)
    expect(rankSuitRoleFor(ace, false)).toMatch(/Beginnings/)
  })

  it('adds major arcana group context for majors', () => {
    const fool = deck.find((c) => c.name === 'The Fool')
    expect(rankSuitRoleFor(fool, false)).toMatch(/Major Arcana/)
    expect(rankSuitRoleFor(fool, true)).toMatch(/Major Arcana/)
  })
})
