import { useEffect, useRef, useState } from 'react'
import './App.css'
import {
  deck,
  hiddenBackImageUrl,
  HIDDEN_BACK_LABEL,
  spreads,
  backVariantIndexForPileIndex,
  pickWindowSliceRange,
  DECK_SIZE,
  publicImageUrl,
} from './tarotData'
import { copyToClipboard } from './native.js'
import { positionBookFor } from './tarotPositionBook.js'
import { orientationBookFor, rankSuitRoleFor } from './tarotGrimoire.js'

/** Must cover longest peer stagger + peer animation (large windows use ~26 cards). */
const PICK_ROUND_TRANSITION_MS = 1050
const PICK_ROUND_TRANSITION_REDUCED_MS = 280

/** ~1 in 7 cards reversed on shuffle (was 50%). */
const REVERSAL_PROBABILITY = 1 / 7

const prefersReducedMotion = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const createDeck = () =>
  deck.map((card) => ({
    ...card,
    reversed: Math.random() < REVERSAL_PROBABILITY,
  }))

const shuffleCards = (cards) => {
  const next = [...cards]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

const formatReadingShareText = (cards, question) => {
  const lines = ['Digital Fae Tarot — reading']
  if (question.trim()) {
    lines.push(`Question: ${question.trim()}`, '')
  }
  cards.forEach((card) => {
    const orient = card.reversed ? 'reversed' : 'upright'
    const short = card.reversed ? card.reversedMeaning : card.uprightMeaning
    lines.push(`${card.spreadSlot.title}: ${card.name} (${orient})`)
    lines.push(short)
    lines.push('')
  })
  return lines.join('\n').trim()
}

/** Placeholder face when art is not ready — shared fae deck artwork until per-card files exist. */
function DeckImagePlaceholder({ label, cardName }) {
  return (
    <div className="deck-image-placeholder" role="img" aria-label={`${label} for ${cardName}`}>
      <img src={hiddenBackImageUrl} alt="" />
    </div>
  )
}

const spreadLayoutClass = {
  3: 'spread-three',
  5: 'spread-five',
}

function ReadingCard({ card, isIdentityFace, isSelected, onFlip }) {
  const [frontBroken, setFrontBroken] = useState(false)
  const [identityBroken, setIdentityBroken] = useState(false)

  const frontImage = card.localFrontFile ? publicImageUrl(card.localFrontFile) : null
  const identityImage = card.localIdentityFile ? publicImageUrl(card.localIdentityFile) : null

  const showFrontPlaceholder = !card.localFrontFile || (card.localFrontFile && frontBroken)
  const showIdentityPlaceholder = !card.localIdentityFile || (card.localIdentityFile && identityBroken)

  const orientation = card.reversed ? 'reversed' : 'upright'
  const flipLabel = `Flip ${card.name} (${orientation}) between story and title sides`

  const onFrontKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onFlip()
    }
  }

  return (
    <article
      className={`reading-card ${isIdentityFace ? 'identity' : ''} ${isSelected ? 'reading-card--selected' : ''}`}
    >
      <div className="reading-card-inner">
        <section className="reading-face reading-front">
          <div
            className="reading-front-img-wrap reading-flip-hit"
            role={isIdentityFace ? undefined : 'button'}
            tabIndex={isIdentityFace ? -1 : 0}
            aria-hidden={isIdentityFace}
            aria-label={isIdentityFace ? undefined : flipLabel}
            onClick={(e) => {
              e.stopPropagation()
              if (!isIdentityFace) onFlip()
            }}
            onKeyDown={isIdentityFace ? undefined : onFrontKeyDown}
          >
            {showFrontPlaceholder ? (
              <DeckImagePlaceholder label="Placeholder story art" cardName={card.name} />
            ) : (
              <img
                src={frontImage}
                alt={`Fae art for ${card.name}${card.reversed ? ', reversed' : ''}`}
                loading="lazy"
                onError={() => setFrontBroken(true)}
                onLoad={() => setFrontBroken(false)}
              />
            )}
          </div>
          {card.reversed && <p className="reversed-mark">REVERSED</p>}
        </section>
        <section className="reading-face reading-identity" aria-label={`${card.name} — name side, ${orientation}`}>
          <div
            className="reading-front-img-wrap reading-identity__img reading-flip-hit"
            role={!isIdentityFace ? undefined : 'button'}
            tabIndex={!isIdentityFace ? -1 : 0}
            aria-hidden={!isIdentityFace}
            aria-label={!isIdentityFace ? undefined : flipLabel}
            onClick={(e) => {
              e.stopPropagation()
              if (isIdentityFace) onFlip()
            }}
            onKeyDown={!isIdentityFace ? undefined : onFrontKeyDown}
          >
            {showIdentityPlaceholder ? (
              <DeckImagePlaceholder label="Placeholder title art" cardName={card.name} />
            ) : (
              <img
                src={identityImage}
                alt=""
                aria-hidden
                loading="lazy"
                onError={() => setIdentityBroken(true)}
                onLoad={() => setIdentityBroken(false)}
              />
            )}
          </div>
          <div className="reading-identity__nameplate">
            <span className="reading-identity__name">{card.name}</span>
            {card.reversed && <span className="reading-identity__orient">Reversed</span>}
          </div>
          {card.reversed && <p className="reversed-mark reversed-mark--identity">REVERSED</p>}
        </section>
      </div>
    </article>
  )
}

const CARD_PREVIEW_MS = 3000

function CardPreviewOverlay({ preview }) {
  if (!preview) return null

  const { card, face } = preview
  const imageUrl =
    face === 'identity'
      ? card.localIdentityFile
        ? publicImageUrl(card.localIdentityFile)
        : null
      : card.localFrontFile
        ? publicImageUrl(card.localFrontFile)
        : null

  const alt =
    face === 'identity'
      ? `${card.name} title art`
      : `Fae art for ${card.name}${card.reversed ? ', reversed' : ''}`

  return (
    <div
      className="card-preview-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${card.name} — ${face === 'identity' ? 'title' : 'story'} art`}
    >
      <div className="card-preview-overlay__backdrop" aria-hidden="true" />
      <figure className="card-preview-overlay__frame">
        {imageUrl ? (
          <img src={imageUrl} alt={alt} className="card-preview-overlay__img" />
        ) : (
          <DeckImagePlaceholder
            label={face === 'identity' ? 'Placeholder title art' : 'Placeholder story art'}
            cardName={card.name}
          />
        )}
        {face === 'identity' && (
          <figcaption className="card-preview-overlay__caption">
            <span className="card-preview-overlay__name">{card.name}</span>
            {card.reversed && <span className="card-preview-overlay__orient">Reversed</span>}
          </figcaption>
        )}
        {face === 'front' && card.reversed && (
          <figcaption className="card-preview-overlay__caption">
            <span className="card-preview-overlay__orient">Reversed</span>
          </figcaption>
        )}
      </figure>
    </div>
  )
}

function GrimoirePanel({ detailCard, revealedCards, onOpenCard }) {
  if (!detailCard) {
    return (
      <>
        <h2 className="info-panel__title">Your reading</h2>
        <p className="info-panel__empty">
          Tap a card&apos;s picture to open its meaning. The grimoire follows whichever card is
          turned.
        </p>
        <ul className="info-panel__spread-list">
          {revealedCards.map((card, index) => (
            <li key={`${card.id}-${index}`}>
              <button
                type="button"
                className="info-panel__spread-link"
                onClick={() => onOpenCard(index)}
              >
                <span className="info-panel__spread-slot">{card.spreadSlot.title}</span>
                <span className="info-panel__spread-card">
                  {card.name}
                  {card.reversed ? ' · reversed' : ''}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </>
    )
  }

  return (
    <>
      <h2 className="info-panel__title">{detailCard.name}</h2>
      {detailCard.keywords?.length > 0 && (
        <p className="info-panel__keywords">
          <span className="info-panel__label">Keywords</span> {detailCard.keywords.join(', ')}
        </p>
      )}
      <section className="info-panel__section" aria-labelledby="grimoire-upright-heading">
        <h3 className="info-panel__section-head" id="grimoire-upright-heading">
          Upright
        </h3>
        <p className="info-panel__body">{orientationBookFor(detailCard, false)}</p>
        <p className="info-panel__body info-panel__body--role">{rankSuitRoleFor(detailCard, false)}</p>
      </section>
      <section className="info-panel__section" aria-labelledby="grimoire-reversed-heading">
        <h3 className="info-panel__section-head" id="grimoire-reversed-heading">
          Reversed
        </h3>
        <p className="info-panel__body">{orientationBookFor(detailCard, true)}</p>
        <p className="info-panel__body info-panel__body--role">{rankSuitRoleFor(detailCard, true)}</p>
      </section>
      <section className="info-panel__section" aria-labelledby="grimoire-position-heading">
        <h3 className="info-panel__section-head" id="grimoire-position-heading">
          In this position
        </h3>
        <p className="info-panel__body">
          {positionBookFor(detailCard.name, detailCard.spreadSlot.key)}
        </p>
      </section>
    </>
  )
}

function App() {
  const [backImageBroken, setBackImageBroken] = useState(false)
  const [spreadSize, setSpreadSize] = useState(3)
  const [question, setQuestion] = useState('')
  const [phase, setPhase] = useState('setup')
  const [drawPile, setDrawPile] = useState([])
  const [selectedPileIndexes, setSelectedPileIndexes] = useState([])
  const [revealedCards, setRevealedCards] = useState([])
  /** Index of the card showing its title side; grimoire + highlight follow this. Only one at a time. */
  const [flippedReadingIndex, setFlippedReadingIndex] = useState(null)
  const [pickGridExiting, setPickGridExiting] = useState(false)
  const [exitingPickGlobalIndex, setExitingPickGlobalIndex] = useState(null)
  const [shareStatus, setShareStatus] = useState('')
  const [cardPreview, setCardPreview] = useState(null)
  const pickTimeoutRef = useRef(null)
  const cardPreviewTimeoutRef = useRef(null)

  const spreadConfig = spreads[spreadSize]
  const detailCard =
    phase === 'revealed' && flippedReadingIndex !== null
      ? revealedCards[flippedReadingIndex]
      : null
  const isLanding = phase === 'setup'

  const picksNeeded = spreadSize
  const picksDone = selectedPileIndexes.length === picksNeeded

  const clearPickTimeout = () => {
    if (pickTimeoutRef.current != null) {
      window.clearTimeout(pickTimeoutRef.current)
      pickTimeoutRef.current = null
    }
  }

  const clearCardPreviewTimeout = () => {
    if (cardPreviewTimeoutRef.current != null) {
      window.clearTimeout(cardPreviewTimeoutRef.current)
      cardPreviewTimeoutRef.current = null
    }
  }

  const showCardPreview = (card, face) => {
    clearCardPreviewTimeout()
    setCardPreview({ card, face })
    cardPreviewTimeoutRef.current = window.setTimeout(() => {
      cardPreviewTimeoutRef.current = null
      setCardPreview(null)
    }, CARD_PREVIEW_MS)
  }

  const resetToLanding = () => {
    clearPickTimeout()
    clearCardPreviewTimeout()
    setCardPreview(null)
    setPhase('setup')
    setDrawPile([])
    setSelectedPileIndexes([])
    setRevealedCards([])
    setFlippedReadingIndex(null)
    setPickGridExiting(false)
    setExitingPickGlobalIndex(null)
    setBackImageBroken(false)
    setShareStatus('')
  }

  const requestNewReading = () => {
    if (phase === 'setup') return
    const ok = window.confirm('Begin a new reading? Your current cards will be cleared.')
    if (ok) resetToLanding()
  }

  useEffect(
    () => () => {
      clearPickTimeout()
      clearCardPreviewTimeout()
    },
    [],
  )

  useEffect(() => {
    if (phase !== 'shuffling') return undefined
    const t = window.setTimeout(() => {
      const shuffled = shuffleCards(createDeck())
      setDrawPile(shuffled.slice(0, DECK_SIZE))
      setPhase('selecting')
    }, prefersReducedMotion() ? 400 : 1500)
    return () => window.clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (!shareStatus) return undefined
    const t = window.setTimeout(() => setShareStatus(''), 2200)
    return () => window.clearTimeout(t)
  }, [shareStatus])

  const copyReading = async () => {
    const text = formatReadingShareText(revealedCards, question)
    try {
      await copyToClipboard(text)
      setShareStatus('Copied')
    } catch {
      setShareStatus('Copy failed')
    }
  }

  return (
    <main className={`app-shell ${isLanding ? 'app-shell--landing' : 'app-shell--session'}`}>
      {isLanding ? (
        <header className="hero hero--landing">
          <p className="hero__sigil" aria-hidden="true">
            ☽ ✦ ☾
          </p>
          <h1 className="hero__title">Digital Fae Tarot Deck</h1>
          <p className="hero__tagline">
            Full fae deck — choose a spread, shuffle, and trust what you pick. Cards may fall upright
            or reversed; the old meanings still hold.
          </p>
        </header>
      ) : (
        <div className="session-top">
          <span className="session-top__spacer" aria-hidden="true" />
          <header className="hero hero--compact session-top__hero">
            <h1 className="hero__title">Digital Fae Tarot Deck</h1>
            <p className="hero__tagline hero__tagline--muted">
              {question.trim() ? question.trim() : 'The cards are cast'}
            </p>
          </header>
          <div className="session-bar">
            <button type="button" className="secondary btn-reset" onClick={requestNewReading}>
              New reading
            </button>
          </div>
        </div>
      )}

      {isLanding && (
        <>
          <figure className="landing-triple-goddess">
            <img
              src={hiddenBackImageUrl}
              alt="Fae deck card back: Mother, Maiden, and Crone among moonlit forest and toadstools."
              loading="eager"
              decoding="async"
            />
          </figure>
          <section className="spread-chooser" aria-labelledby="spread-chooser-heading">
            <div className="spread-chooser__frame">
              <h2 id="spread-chooser-heading" className="spread-chooser__heading">
                Reading layout
              </h2>
              <p className="spread-chooser__sub">How many doors do you open?</p>
              <label className="question-field">
                <span className="question-field__label">Optional question</span>
                <input
                  type="text"
                  className="question-field__input"
                  name="reading-question"
                  maxLength={160}
                  placeholder="What do you want the cards to speak to?"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
              </label>
              <div
                className="spread-chooser__options"
                role="radiogroup"
                aria-labelledby="spread-chooser-heading"
              >
                <label
                  className={`spread-option ${spreadSize === 3 ? 'spread-option--active' : ''}`}
                >
                  <input
                    type="radio"
                    name="spread-size"
                    checked={spreadSize === 3}
                    onChange={() => setSpreadSize(3)}
                  />
                  <span className="spread-option__glyph" aria-hidden="true">
                    ✦ ✦ ✦
                  </span>
                  <span className="spread-option__title">Three cards</span>
                  <span className="spread-option__desc">Past · Present · Future</span>
                </label>
                <label
                  className={`spread-option ${spreadSize === 5 ? 'spread-option--active' : ''}`}
                >
                  <input
                    type="radio"
                    name="spread-size"
                    checked={spreadSize === 5}
                    onChange={() => setSpreadSize(5)}
                  />
                  <span className="spread-option__glyph" aria-hidden="true">
                    ✦ ✦ ✦ ✦ ✦
                  </span>
                  <span className="spread-option__title">Five cards</span>
                  <span className="spread-option__desc">
                    Past · Present · Future · Challenge · Likely outcome (cross spread)
                  </span>
                </label>
              </div>
              <button
                type="button"
                className="btn-shuffle"
                onClick={() => {
                  clearPickTimeout()
                  setPhase('shuffling')
                  setSelectedPileIndexes([])
                  setRevealedCards([])
                  setFlippedReadingIndex(null)
                  setPickGridExiting(false)
                  setExitingPickGlobalIndex(null)
                  setDrawPile([])
                  setBackImageBroken(false)
                  setShareStatus('')
                }}
              >
                Shuffle & begin
              </button>
            </div>
          </section>
        </>
      )}

      {phase === 'shuffling' && (
        <section className="shuffle-stage" aria-busy="true" aria-live="polite">
          <p className="shuffle-status">Shuffling the deck…</p>
          <div className="shuffle-deck" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <div
                key={i}
                className="shuffle-deck-card"
                style={{ animationDelay: `${i * 42}ms` }}
              />
            ))}
          </div>
        </section>
      )}

      {phase === 'selecting' && (
        <section className="selection-area">
          <img
            src={hiddenBackImageUrl}
            alt=""
            aria-hidden
            className="pick-back-probe"
            onError={() => setBackImageBroken(true)}
            onLoad={() => setBackImageBroken(false)}
          />
          <div className="status-line">
            {(() => {
              const round = selectedPileIndexes.length
              const slot = spreadConfig[round]
              const { length: windowLen } = pickWindowSliceRange(round, picksNeeded, drawPile.length)
              return (
                <>
                  <strong className="status-line__position">{slot.title}</strong>
                  <span className="status-line__meta">
                    {' '}
                    — choose 1 of {windowLen}
                    <span className="status-line__step">
                      {' '}
                      · step {round + 1} of {picksNeeded}
                    </span>
                  </span>
                </>
              )
            })()}
          </div>
          <div className="pick-window-perspective">
            <div key={selectedPileIndexes.length} className="pick-grid pick-grid--window">
              {(() => {
                const round = selectedPileIndexes.length
                const { start: windowStart, length: windowLen } = pickWindowSliceRange(
                  round,
                  picksNeeded,
                  drawPile.length,
                )
                const windowCards = drawPile.slice(windowStart, windowStart + windowLen)
                return windowCards.map((card, localIndex) => {
                  const globalIndex = windowStart + localIndex
                  const isPicked = selectedPileIndexes.includes(globalIndex)
                  const v = backVariantIndexForPileIndex(globalIndex)
                  const slot = spreadConfig[round]
                  const isExitChosen = pickGridExiting && exitingPickGlobalIndex === globalIndex
                  const isExitPeer =
                    pickGridExiting && exitingPickGlobalIndex !== null && !isExitChosen
                  const peerDir = localIndex % 2 === 0 ? -1 : 1
                  return (
                    <button
                      key={`${round}-${card.id}`}
                      type="button"
                      className={[
                        'pick-card',
                        `pick-card--back-${v}`,
                        isPicked ? 'picked' : '',
                        isExitChosen ? 'pick-card--exit-chosen' : '',
                        isExitPeer ? 'pick-card--exit-peer' : '',
                        !pickGridExiting ? 'pick-card--enter-reveal' : '',
                        backImageBroken ? 'pick-card--broken' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={{
                        '--pick-stagger': localIndex,
                        '--peer-dir': peerDir,
                        ...(backImageBroken
                          ? {}
                          : { '--pick-back': `url("${hiddenBackImageUrl}")` }),
                      }}
                      aria-label={`Pick card ${localIndex + 1} of ${windowLen} for ${slot.title}`}
                      disabled={isPicked || picksDone || pickGridExiting}
                      onClick={() => {
                        if (picksDone || pickGridExiting) return
                        clearPickTimeout()
                        setExitingPickGlobalIndex(globalIndex)
                        setPickGridExiting(true)
                        const delay = prefersReducedMotion()
                          ? PICK_ROUND_TRANSITION_REDUCED_MS
                          : PICK_ROUND_TRANSITION_MS
                        pickTimeoutRef.current = window.setTimeout(() => {
                          pickTimeoutRef.current = null
                          const nextSelections = [...selectedPileIndexes, globalIndex]
                          setSelectedPileIndexes(nextSelections)
                          setExitingPickGlobalIndex(null)
                          setPickGridExiting(false)
                          if (nextSelections.length === picksNeeded) {
                            const chosen = nextSelections.map((pileIndex, slotIdx) => ({
                              ...drawPile[pileIndex],
                              spreadSlot: spreadConfig[slotIdx],
                            }))
                            setRevealedCards(chosen)
                            setFlippedReadingIndex(null)
                            setPhase('revealed')
                          }
                        }, delay)
                      }}
                    >
                      {backImageBroken ? (
                        <div className="pick-card-fallback" role="img" aria-label={HIDDEN_BACK_LABEL}>
                          <span>{HIDDEN_BACK_LABEL}</span>
                        </div>
                      ) : null}
                    </button>
                  )
                })
              })()}
            </div>
          </div>
        </section>
      )}

      {phase === 'revealed' && (
        <section className="reading-area">
          <div className="reading-spread">
            <div className="reading-toolbar">
              <p className="reading-hint">
                <strong>Tap the card picture</strong> to turn it — story art on one side,{' '}
                <strong>name and orientation</strong> on the other. Only one card stays turned; the
                grimoire always matches the turned card.
              </p>
              <button type="button" className="secondary btn-share" onClick={copyReading}>
                {shareStatus === 'Copied' ? 'Copied' : 'Copy reading'}
              </button>
            </div>
            <div className={`spread-layout ${spreadLayoutClass[spreadSize]}`}>
              {revealedCards.map((card, index) => {
                const isFlipped = flippedReadingIndex === index
                return (
                  <div
                    className={`spread-slot spread-slot--deal spread-slot--${card.spreadSlot.key}`}
                    key={`${card.id}-${index}`}
                    data-testid={`spread-${card.spreadSlot.key}`}
                    style={{ animationDelay: `${index * 0.09}s` }}
                  >
                    <h2 className="spread-slot-heading">
                      <span className="spread-slot-title-text">{card.spreadSlot.title}</span>
                    </h2>
                    <ReadingCard
                      key={`${card.id}-${index}`}
                      card={card}
                      isIdentityFace={isFlipped}
                      isSelected={isFlipped}
                      onFlip={() => {
                        const willShowIdentity = flippedReadingIndex !== index
                        showCardPreview(card, willShowIdentity ? 'identity' : 'front')
                        setFlippedReadingIndex((current) => (current === index ? null : index))
                      }}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          <aside
            key={flippedReadingIndex ?? 'none'}
            role="complementary"
            aria-label="Card meaning"
            className="info-panel info-panel--live info-panel--guidebook"
            aria-live="polite"
          >
            <GrimoirePanel
              detailCard={detailCard}
              revealedCards={revealedCards}
              onOpenCard={setFlippedReadingIndex}
            />
          </aside>
        </section>
      )}

      {cardPreview && <CardPreviewOverlay preview={cardPreview} />}
    </main>
  )
}

export default App
