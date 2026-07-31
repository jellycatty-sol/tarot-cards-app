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

const stripBookPrefixes = (book) => {
  let text = book.trim()
  let reversed = false

  if (/^Reversed,\s*traditionally[,:]?\s*/i.test(text)) {
    reversed = true
    text = text.replace(/^Reversed,\s*traditionally[,:]?\s*/i, '')
  } else if (/^Reversed:\s*/i.test(text)) {
    reversed = true
    text = text.replace(/^Reversed:\s*/i, '')
  } else if (/^Reversed,\s*/i.test(text)) {
    reversed = true
    text = text.replace(/^Reversed,\s*/i, '')
  } else if (/^Traditionally,\s*/i.test(text)) {
    text = text.replace(/^Traditionally,\s*/i, '')
  }

  return { body: text.trim(), reversed }
}

const hasMultipleSentences = (text) => /[.!?]\s+[A-Z“(]/.test(text)

const firstClauseHasVerb = (text) => {
  const clause = text.split(/[;—]/)[0]
  return /\b(is|are|was|were|means|warns|shows|names|carries|adds|reads|opens|stands|remains|holds|becomes|may|can|will|has|have|speaks|describes|links|points|stays|appear|warns)\b/i.test(
    clause,
  )
}

const isPersonDescription = (text) =>
  /^(a |an |fair |good |dark )/i.test(text) ||
  /\b(man|woman|young man|young woman|querent|married|messenger|student|figure)\b/i.test(
    text.split(/[;,]/)[0],
  )

const isCompleteProse = (text) =>
  hasMultipleSentences(text) ||
  firstClauseHasVerb(text) ||
  /^(readings|two lines|this almost|on the face|the meanings|aside from|either way|by one account|the sense stays|the same meanings|tradition warns|often read)/i.test(
    text,
  )

const formatReversedBookBody = (body) => {
  if (isCompleteProse(body)) {
    return ensureSentence(/^reversed\b/i.test(body) ? body : `Reversed, ${body}`)
  }
  if (/^the same\b/i.test(body)) {
    return ensureSentence(`Reversed, ${lowerFirst(body)}`)
  }
  if (isPersonDescription(body)) {
    return ensureSentence(`Reversed, tradition often describes ${lowerFirst(body)}`)
  }
  if (/^the /i.test(body)) {
    return ensureSentence(`Reversed, tradition reads this card as ${lowerFirst(body)}`)
  }
  if (/^(good|bad|wise|kind|mental|forced|common|void|also|another)\b/i.test(body)) {
    return ensureSentence(`Reversed, tradition may read this as ${lowerFirst(body)}`)
  }
  return ensureSentence(`Reversed, tradition links this card with ${lowerFirst(body)}`)
}

const formatUprightBookBody = (body) => {
  if (isCompleteProse(body)) {
    return ensureSentence(/^traditionally\b/i.test(body) ? body : `Traditionally, ${body}`)
  }
  if (isPersonDescription(body)) {
    return ensureSentence(`Traditionally, this card often describes ${lowerFirst(body)}`)
  }
  if (/^the /i.test(body)) {
    return ensureSentence(`Traditionally, this card speaks of ${lowerFirst(body)}`)
  }
  return ensureSentence(`Traditionally, this card is linked with ${lowerFirst(body)}`)
}

const formatBookParagraph = (book, reversed) => {
  const { body, reversed: bookReversed } = stripBookPrefixes(book)
  return (reversed ?? bookReversed)
    ? formatReversedBookBody(body)
    : formatUprightBookBody(body)
}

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

const majorRoleSentence = (card) =>
  `As a Major Arcana card, ${card.name} belongs to life's larger patterns—a chapter heading rather than a passing detail.`

const formatMeaningParagraph = (card, reversed = false) => {
  const gloss = reversed ? card.reversedMeaning : card.uprightMeaning

  if (card.arcana === 'major') {
    return `${glossAsSentence(gloss)} ${majorRoleSentence(card)}`
  }

  const suitMatch = gloss.match(/^(.+?)\.\s+(In [^.]+\.)$/)
  if (suitMatch) {
    const [, keywords, suitPart] = suitMatch
    const kw = ensureSentence(`In a reading it often points to ${lowerFirst(keywords.trim())}`)
    return `${kw} ${ensureSentence(suitPart.trim())}`
  }

  return glossAsSentence(gloss)
}

/**
 * Modern gloss as a full sentence, then major-arcana framing when needed.
 */
export const rankSuitRoleFor = (card, reversed = false) => formatMeaningParagraph(card, reversed)

export const orientationBookFor = (card, reversed = false) =>
  reversed ? card.reversedBook : card.uprightBook

/** One cohesive upright or reversed paragraph for the grimoire. */
export const orientationSectionFor = (card, reversed = false) => {
  const bookParagraph = formatBookParagraph(orientationBookFor(card, reversed), reversed)
  const meaningParagraph = formatMeaningParagraph(card, reversed)
  return `${bookParagraph} ${meaningParagraph}`
}
