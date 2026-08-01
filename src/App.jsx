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
import { copyToClipboard, exitApplication, isNativeApp } from './native.js'
import { readerGuidanceFor, positionReaderFor } from './tarotReader.js'
import { assignSpreadOrientations } from './spreadOrientations.js'

/** Must cover longest peer stagger + peer animation (large windows use ~26 cards). */
const PICK_ROUND_TRANSITION_MS = 1050
const PICK_ROUND_TRANSITION_REDUCED_MS = 280

const prefersReducedMotion = () => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const createDeck = () => deck.map((card) => ({ ...card }))

const shuffleCards = (cards) => {
  const next = [...cards]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

const formatReadingShareText = (cards) => {
  const lines = ['Digital Fae Tarot — reading']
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

function ReadingCard({ card, isSelected, onOpenPicture }) {
  const [frontBroken, setFrontBroken] = useState(false)

  const frontImage = card.localFrontFile ? publicImageUrl(card.localFrontFile) : null
  const showFrontPlaceholder = !card.localFrontFile || (card.localFrontFile && frontBroken)

  const openLabel = `Open ${card.name} artwork (${card.reversed ? 'reversed' : 'upright'})`

  const onOpenKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onOpenPicture()
    }
  }

  return (
    <article
      className={`reading-card ${card.reversed ? 'reading-card--reversed' : ''} ${isSelected ? 'reading-card--selected' : ''}`}
    >
      <section className="reading-face reading-front">
        <div
          className="reading-front-img-wrap reading-open-hit"
          role="button"
          tabIndex={0}
          aria-label={openLabel}
          onClick={(e) => {
            e.stopPropagation()
            onOpenPicture()
          }}
          onKeyDown={onOpenKeyDown}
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
    </article>
  )
}

function CardViewerModal({ viewer, onFlip, onExit }) {
  const overlayRef = useRef(null)
  const [frontBroken, setFrontBroken] = useState(false)
  const [identityBroken, setIdentityBroken] = useState(false)

  useEffect(() => {
    if (!viewer) return undefined

    const overlay = overlayRef.current
    if (!overlay) return undefined

    const blockPinchZoom = (event) => {
      if (event.touches.length > 1) event.preventDefault()
    }
    const blockGestureZoom = (event) => event.preventDefault()

    overlay.addEventListener('touchmove', blockPinchZoom, { passive: false })
    overlay.addEventListener('gesturestart', blockGestureZoom)
    overlay.addEventListener('gesturechange', blockGestureZoom)

    return () => {
      overlay.removeEventListener('touchmove', blockPinchZoom)
      overlay.removeEventListener('gesturestart', blockGestureZoom)
      overlay.removeEventListener('gesturechange', blockGestureZoom)
    }
  }, [viewer])

  if (!viewer) return null

  const { card, face } = viewer

  const frontImage = card.localFrontFile ? publicImageUrl(card.localFrontFile) : null
  const identityImage = card.localIdentityFile ? publicImageUrl(card.localIdentityFile) : null

  const showFrontPlaceholder = !card.localFrontFile || (card.localFrontFile && frontBroken)
  const showIdentityPlaceholder = !card.localIdentityFile || (card.localIdentityFile && identityBroken)
  const isIdentity = face === 'identity'

  return (
    <div
      ref={overlayRef}
      className="card-viewer-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${card.name} card viewer`}
    >
      <button
        type="button"
        className="card-viewer-overlay__backdrop"
        aria-label="Close card viewer"
        onClick={onExit}
      />
      <div className="card-viewer-overlay__panel">
        <div
          className={`card-viewer-overlay__card ${isIdentity ? 'identity' : ''} ${card.reversed ? 'card-viewer-overlay__card--reversed' : ''}`}
        >
          <div className="card-viewer-overlay__card-inner">
            <section className="card-viewer-overlay__face card-viewer-overlay__face--front">
              <div className="card-viewer-overlay__img-wrap">
                {showFrontPlaceholder ? (
                  <DeckImagePlaceholder label="Placeholder story art" cardName={card.name} />
                ) : (
                  <img
                    src={frontImage}
                    alt={`Fae art for ${card.name}${card.reversed ? ', reversed' : ''}`}
                    className="card-viewer-overlay__img"
                    draggable={false}
                    onError={() => setFrontBroken(true)}
                    onLoad={() => setFrontBroken(false)}
                  />
                )}
              </div>
              {card.reversed && <p className="reversed-mark">REVERSED</p>}
            </section>
            <section
              className="card-viewer-overlay__face card-viewer-overlay__face--identity"
              aria-label={`${card.name} — name side`}
            >
              <div className="card-viewer-overlay__img-wrap">
                {showIdentityPlaceholder ? (
                  <DeckImagePlaceholder label="Placeholder title art" cardName={card.name} />
                ) : (
                  <img
                    src={identityImage}
                    alt=""
                    aria-hidden
                    className="card-viewer-overlay__img"
                    draggable={false}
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
        </div>
        <div className="card-viewer-overlay__actions">
          <button type="button" className="secondary card-viewer-overlay__flip" onClick={onFlip}>
            Flip card
          </button>
          <button type="button" className="secondary card-viewer-overlay__exit" onClick={onExit}>
            Exit
          </button>
        </div>
      </div>
    </div>
  )
}

function ExitConfirmDialog({ open, onHomepage, onGoBack, onExit }) {
  if (!open) return null

  return (
    <div className="exit-dialog-overlay">
      <div
        className="exit-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-dialog-title"
      >
        <h2 className="exit-dialog__title" id="exit-dialog-title">
          Do you want to exit?
        </h2>
        <div className="exit-dialog__actions">
          <button type="button" className="secondary exit-dialog__btn" onClick={onGoBack}>
            No, go back
          </button>
          <button type="button" className="secondary exit-dialog__btn" onClick={onHomepage}>
            No, take me to homepage
          </button>
          <button type="button" className="exit-dialog__btn exit-dialog__btn--exit" onClick={onExit}>
            Exit
          </button>
        </div>
      </div>
    </div>
  )
}

function GrimoirePanel({ detailCard, revealedCards, onOpenCard, onSelectCard }) {
  if (!detailCard) {
    return (
      <>
        <h2 className="info-panel__title">Your reading</h2>
        <p className="info-panel__empty">
          Tap a card&apos;s picture to open it up close, or use <strong>Next</strong> below to walk
          through each card&apos;s meaning.
        </p>
        <ul className="info-panel__spread-list">
          {revealedCards.map((card, index) => (
            <li key={`${card.id}-${index}`}>
              <button
                type="button"
                className="info-panel__spread-link"
                onClick={() => (onSelectCard ? onSelectCard(index) : onOpenCard(index))}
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
      <p className="info-panel__orientation">
        For this reading, read the &apos;{detailCard.reversed ? 'reversed' : 'upright'}&apos; section.
      </p>
      <section className="info-panel__section" aria-labelledby="grimoire-upright-heading">
        <h3 className="info-panel__section-head" id="grimoire-upright-heading">
          Upright
        </h3>
        <p className="info-panel__body">{readerGuidanceFor(detailCard, false)}</p>
      </section>
      <section className="info-panel__section" aria-labelledby="grimoire-reversed-heading">
        <h3 className="info-panel__section-head" id="grimoire-reversed-heading">
          Reversed
        </h3>
        <p className="info-panel__body">{readerGuidanceFor(detailCard, true)}</p>
      </section>
      <section className="info-panel__section" aria-labelledby="grimoire-position-heading">
        <h3 className="info-panel__section-head" id="grimoire-position-heading">
          {detailCard.spreadSlot.title}
        </h3>
        <p className="info-panel__body">
          {positionReaderFor(
            detailCard,
            detailCard.spreadSlot.key,
            detailCard.reversed,
            detailCard.spreadSlot.title,
          )}
        </p>
      </section>
    </>
  )
}

function App() {
  const [backImageBroken, setBackImageBroken] = useState(false)
  const [spreadSize, setSpreadSize] = useState(3)
  const [phase, setPhase] = useState('setup')
  const [drawPile, setDrawPile] = useState([])
  const [selectedPileIndexes, setSelectedPileIndexes] = useState([])
  const [revealedCards, setRevealedCards] = useState([])
  /** Index of the card whose meaning is shown in the grimoire. */
  const [activeReadingIndex, setActiveReadingIndex] = useState(null)
  const [pickGridExiting, setPickGridExiting] = useState(false)
  const [exitingPickGlobalIndex, setExitingPickGlobalIndex] = useState(null)
  const [shareStatus, setShareStatus] = useState('')
  const [cardViewer, setCardViewer] = useState(null)
  const [exitPromptOpen, setExitPromptOpen] = useState(false)
  const pickTimeoutRef = useRef(null)
  const grimoireRef = useRef(null)
  const cardViewerRef = useRef(null)
  const exitPromptOpenRef = useRef(false)

  const spreadConfig = spreads[spreadSize]
  const detailCard =
    phase === 'revealed' && activeReadingIndex !== null ? revealedCards[activeReadingIndex] : null
  const isLanding = phase === 'setup'

  cardViewerRef.current = cardViewer
  exitPromptOpenRef.current = exitPromptOpen

  const picksNeeded = spreadSize
  const picksDone = selectedPileIndexes.length === picksNeeded

  const clearPickTimeout = () => {
    if (pickTimeoutRef.current != null) {
      window.clearTimeout(pickTimeoutRef.current)
      pickTimeoutRef.current = null
    }
  }

  const openCardViewer = (index, face = 'front') => {
    setActiveReadingIndex(index)
    setCardViewer({
      card: revealedCards[index],
      face,
    })
  }

  const selectReadingCard = (index) => {
    setActiveReadingIndex(index)
    setCardViewer(null)
  }

  const goToNextReadingCard = () => {
    if (!revealedCards.length) return
    const nextIndex =
      activeReadingIndex === null ? 0 : (activeReadingIndex + 1) % revealedCards.length
    selectReadingCard(nextIndex)
    if (typeof grimoireRef.current?.scrollIntoView === 'function') {
      grimoireRef.current.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'nearest',
      })
    }
  }

  const closeCardViewer = () => {
    setCardViewer(null)
  }

  const flipCardViewer = () => {
    setCardViewer((current) =>
      current ? { ...current, face: current.face === 'front' ? 'identity' : 'front' } : null,
    )
  }

  const resetToLanding = () => {
    clearPickTimeout()
    setCardViewer(null)
    setPhase('setup')
    setDrawPile([])
    setSelectedPileIndexes([])
    setRevealedCards([])
    setActiveReadingIndex(null)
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

  const openExitPrompt = () => setExitPromptOpen(true)

  const handleExitGoBack = () => {
    setExitPromptOpen(false)
  }

  const handleExitHomepage = () => {
    setExitPromptOpen(false)
    resetToLanding()
  }

  const handleExitApp = () => {
    setExitPromptOpen(false)
    void exitApplication()
  }

  useEffect(() => () => clearPickTimeout(), [])

  useEffect(() => {
    if (!isNativeApp()) return undefined

    let listener
    const setup = async () => {
      const { App } = await import('@capacitor/app')
      listener = await App.addListener('backButton', () => {
        if (cardViewerRef.current) {
          setCardViewer(null)
          return
        }
        if (exitPromptOpenRef.current) {
          setExitPromptOpen(false)
          return
        }
        setExitPromptOpen(true)
      })
    }

    void setup()
    return () => {
      void listener?.remove()
    }
  }, [])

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
    const text = formatReadingShareText(revealedCards)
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
            <p className="hero__tagline hero__tagline--muted">The cards are cast</p>
          </header>
          <div className="session-bar">
            <button type="button" className="secondary btn-exit" onClick={openExitPrompt}>
              Exit
            </button>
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
                  setActiveReadingIndex(null)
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
                            const chosen = assignSpreadOrientations(
                              nextSelections.map((pileIndex, slotIdx) => ({
                                ...drawPile[pileIndex],
                                spreadSlot: spreadConfig[slotIdx],
                              })),
                            )
                            setRevealedCards(chosen)
                            setActiveReadingIndex(null)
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
                <strong>Tap the card picture</strong> to open it up close. Use <strong>Flip card</strong>{' '}
                to see the name side, and <strong>Exit</strong> when you&apos;re done. The grimoire
                follows whichever card you open.
              </p>
              <button type="button" className="secondary btn-share" onClick={copyReading}>
                {shareStatus === 'Copied' ? 'Copied' : 'Copy reading'}
              </button>
            </div>
            <div className={`spread-layout ${spreadLayoutClass[spreadSize]}`}>
              {revealedCards.map((card, index) => {
                const isActive = activeReadingIndex === index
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
                      isSelected={isActive}
                      onOpenPicture={() => openCardViewer(index, 'front')}
                    />
                  </div>
                )
              })}
            </div>
          </div>

          <aside
            ref={grimoireRef}
            key={activeReadingIndex ?? 'none'}
            role="complementary"
            aria-label="Card meaning"
            className="info-panel info-panel--live info-panel--guidebook"
            aria-live="polite"
          >
            <GrimoirePanel
              detailCard={detailCard}
              revealedCards={revealedCards}
              onOpenCard={(index) => openCardViewer(index, 'front')}
              onSelectCard={selectReadingCard}
            />
            <div className="info-panel__nav">
              <button
                type="button"
                className="info-panel__next"
                onClick={goToNextReadingCard}
                aria-label={
                  activeReadingIndex === null
                    ? 'Next card meaning'
                    : `Next card meaning (${((activeReadingIndex + 1) % revealedCards.length) + 1} of ${revealedCards.length})`
                }
              >
                Next
              </button>
            </div>
          </aside>
        </section>
      )}

      {cardViewer && (
        <CardViewerModal viewer={cardViewer} onFlip={flipCardViewer} onExit={closeCardViewer} />
      )}

      <ExitConfirmDialog
        open={exitPromptOpen}
        onHomepage={handleExitHomepage}
        onGoBack={handleExitGoBack}
        onExit={handleExitApp}
      />
    </main>
  )
}

export default App
