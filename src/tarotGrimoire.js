/**
 * Grimoire copy helpers — upright/reversed sections weave traditional book
 * text and the card's modern gloss into one cohesive paragraph.
 */

const ensureSentence = (text) => {
  const trimmed = text.trim().replace(/\s+/g, ' ')
  if (!trimmed) return ''
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`
}

const lowerFirst = (text) => {
  if (!text) return text
  return text.charAt(0).toLowerCase() + text.slice(1)
}

/** True when the book body is already a full clause, not a noun list. */
const isAlreadyClause = (text) => {
  if (/^(readings|two lines|this card|the card|it )\b/i.test(text)) return true
  const colonAt = text.indexOf(':')
  const head = colonAt > -1 && colonAt < 70 ? text.slice(0, colonAt) : text.split(/[.!?]/)[0]
  const firstChunk = head.split(',')[0]
  return /\b(are|is|was|were|means|warns|shows|suggests|carries|points)\b/i.test(firstChunk)
}

/** Turn list-like book leads into readable sentence openings. */
const normalizeBookLead = (book, reversed) => {
  let text = book.trim()

  if (/^Reversed,\s*traditionally[,:]?\s*/i.test(text)) {
    text = text.replace(/^Reversed,\s*traditionally[,:]?\s*/i, '')
    return ensureSentence(`Reversed, this card is traditionally associated with ${lowerFirst(text)}`)
  }

  if (/^Reversed:\s*/i.test(text)) {
    text = text.replace(/^Reversed:\s*/i, '')
    return ensureSentence(`Reversed, this card is traditionally associated with ${lowerFirst(text)}`)
  }

  if (/^Reversed,\s*/i.test(text)) {
    text = text.replace(/^Reversed,\s*/i, '')
    if (isAlreadyClause(text)) {
      return ensureSentence(`Reversed, ${text}`)
    }
    return ensureSentence(`Reversed, this card is traditionally associated with ${lowerFirst(text)}`)
  }

  if (/^Traditionally,\s*/i.test(text)) {
    text = text.replace(/^Traditionally,\s*/i, '')
    if (isAlreadyClause(text)) {
      return ensureSentence(`Traditionally, ${text}`)
    }
    return ensureSentence(`Traditionally, this card is associated with ${lowerFirst(text)}`)
  }

  if (reversed && !/^Reversed\b/i.test(text)) {
    return ensureSentence(`Reversed, ${lowerFirst(text)}`)
  }

  return ensureSentence(text)
}

const majorRoleSentence = (card) =>
  `As a Major Arcana card, ${card.name} belongs to life's larger patterns—a chapter heading rather than a passing detail.`

const glossAsSentence = (gloss) => {
  const g = gloss.trim()
  if (!g) return ''

  const asClause = (sentence) => {
    const s = sentence.trim()
    if (!s) return ''
    if (/^(In |This |These |As |When |For )/i.test(s)) return ensureSentence(s)
    return ensureSentence(`In a reading it often points to ${lowerFirst(s)}`)
  }

  if (g.includes('. ')) {
    const parts = g.split(/(?<=[.!?])\s+/).filter(Boolean)
    return [asClause(parts[0]), ...parts.slice(1).map(ensureSentence)].join(' ')
  }

  return asClause(g)
}

/**
 * Modern gloss as a full sentence, then major-arcana framing when needed.
 */
export const rankSuitRoleFor = (card, reversed = false) => {
  const gloss = reversed ? card.reversedMeaning : card.uprightMeaning
  const glossSentence = glossAsSentence(gloss)

  if (card.arcana === 'major') {
    return `${glossSentence} ${majorRoleSentence(card)}`
  }
  return glossSentence
}

export const orientationBookFor = (card, reversed = false) =>
  reversed ? card.reversedBook : card.uprightBook

/** One cohesive upright or reversed paragraph for the grimoire. */
export const orientationSectionFor = (card, reversed = false) => {
  const bookParagraph = normalizeBookLead(orientationBookFor(card, reversed), reversed)
  const roleParagraph = rankSuitRoleFor(card, reversed)
  return `${bookParagraph} ${roleParagraph}`
}
