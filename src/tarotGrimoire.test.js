import { describe, it, expect } from 'vitest'
import { deck } from './tarotData.js'
import { orientationSectionFor, rankSuitRoleFor } from './tarotGrimoire.js'

describe('tarotGrimoire', () => {
  it('builds one upright paragraph that blends book text and rank/suit role', () => {
    const ace = deck.find((c) => c.name === 'Ace of Pentacles')
    const section = orientationSectionFor(ace, false)
    expect(section).toMatch(/Traditionally, this card is associated with/)
    expect(section).toMatch(/Pentacles/)
    expect(section).toMatch(/Beginnings|beginnings|fresh energy/)
    expect(section.split('\n').length).toBe(1)
  })

  it('builds one reversed major paragraph with Major Arcana framing', () => {
    const death = deck.find((c) => c.name === 'Death')
    const section = orientationSectionFor(death, true)
    expect(section).toMatch(/^Reversed, this card is traditionally associated with/)
    expect(section).toMatch(/Major Arcana/)
    expect(section).toMatch(/Fear of change|clinging to the past/)
    expect(section).not.toMatch(/\n/)
  })

  it('keeps role helper available for majors and minors', () => {
    const fool = deck.find((c) => c.name === 'The Fool')
    expect(rankSuitRoleFor(fool, false)).toMatch(/Major Arcana/)
    expect(rankSuitRoleFor(fool, true)).toMatch(/Major Arcana/)
  })
})
