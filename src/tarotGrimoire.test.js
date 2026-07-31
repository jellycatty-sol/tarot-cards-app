import { describe, it, expect } from 'vitest'
import { deck } from './tarotData.js'
import { orientationSectionFor, rankSuitRoleFor } from './tarotGrimoire.js'

const BAD_PATTERNS = [
  [/associated with still\b/i, 'associated-with-still'],
  [/associated with good,/i, 'associated-with-good-comma'],
  [/may read this as good,/i, 'may-read-as-good-comma'],
  [/as still good/i, 'as-still-good'],
  [/describes good fair woman/i, 'describes-good-fair-woman'],
  [/associated with the same energies,/i, 'associated-with-the-same-energies'],
  [/associated with the same in kind/i, 'associated-with-the-same-in-kind'],
  [/traditionally associated with loss,/i, 'associated-with-loss'],
  [/traditionally associated with light,/i, 'associated-with-light'],
  [/traditionally associated with passion/i, 'associated-with-passion'],
  [/traditionally associated with dishonest,/i, 'associated-with-dishonest'],
  [/traditionally associated with dishonest man/i, 'associated-with-dishonest-man'],
]

describe('tarotGrimoire', () => {
  it('builds one upright paragraph that blends book text and rank/suit role', () => {
    const ace = deck.find((c) => c.name === 'Ace of Pentacles')
    const section = orientationSectionFor(ace, false)
    expect(section).toMatch(/Traditionally,/)
    expect(section).toMatch(/Pentacles/)
    expect(section).toMatch(/Beginnings|beginnings|fresh energy/)
    expect(section.split('\n').length).toBe(1)
  })

  it('builds one reversed major paragraph with Major Arcana framing', () => {
    const death = deck.find((c) => c.name === 'Death')
    const section = orientationSectionFor(death, true)
    expect(section).toMatch(/^Reversed,/)
    expect(section).toMatch(/Major Arcana/)
    expect(section).toMatch(/Fear of change|clinging to the past/)
    expect(section).not.toMatch(/\n/)
  })

  it('reads King of Wands reversed as a coherent paragraph', () => {
    const king = deck.find((c) => c.name === 'King of Wands')
    const section = orientationSectionFor(king, true)
    expect(section).toMatch(/stern/)
    expect(section).toMatch(/domination|rigidity|poor judgement/i)
    expect(section).not.toMatch(/associated with still/i)
    expect(section).not.toMatch(/as still good/i)
  })

  it('reads Queen of Cups upright without broken grammar', () => {
    const queen = deck.find((c) => c.name === 'Queen of Cups')
    const section = orientationSectionFor(queen, false)
    expect(section).toMatch(/good, fair woman/i)
    expect(section).not.toMatch(/describes good fair woman/i)
  })

  it('keeps role helper available for majors and minors', () => {
    const fool = deck.find((c) => c.name === 'The Fool')
    expect(rankSuitRoleFor(fool, false)).toMatch(/Major Arcana/)
    expect(rankSuitRoleFor(fool, true)).toMatch(/Major Arcana/)
  })

  it('every card orientation reads cleanly without known broken patterns', () => {
    const failures = []
    for (const card of deck) {
      for (const reversed of [false, true]) {
        const text = orientationSectionFor(card, reversed)
        for (const [pattern, label] of BAD_PATTERNS) {
          if (pattern.test(text)) {
            failures.push(`${card.name} ${reversed ? 'reversed' : 'upright'}: ${label}`)
          }
        }
        if (text.length < 40) {
          failures.push(`${card.name} ${reversed ? 'reversed' : 'upright'}: too-short`)
        }
      }
    }
    expect(failures).toEqual([])
  })
})
