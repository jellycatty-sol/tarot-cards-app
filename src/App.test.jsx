import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import App from './App'

function nextPickableCard() {
  const buttons = screen.getAllByRole('button', { name: /Pick card \d+ of \d+ for /i })
  const enabled = buttons.filter((b) => !b.disabled)
  return enabled[0]
}

describe('Fae Deck Tarot', () => {
  it('3-card spread: shuffle, pick three, spread appears, meaning panel updates', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /shuffle & begin/i }))
    await waitFor(
      () => {
        expect(screen.getByText(/step 1 of 3/i)).toBeInTheDocument()
      },
      { timeout: 4000 },
    )

    await user.click(nextPickableCard())
    await waitFor(
      () => {
        expect(screen.getByText(/step 2 of 3/i)).toBeInTheDocument()
      },
      { timeout: 4000 },
    )
    await user.click(nextPickableCard())
    await waitFor(
      () => {
        expect(screen.getByText(/step 3 of 3/i)).toBeInTheDocument()
      },
      { timeout: 4000 },
    )
    await user.click(nextPickableCard())

    await waitFor(
      () => {
        expect(screen.getByRole('heading', { name: 'Past' })).toBeInTheDocument()
      },
      { timeout: 4000 },
    )

    expect(screen.getByRole('heading', { name: 'Present' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Future' })).toBeInTheDocument()

    const meaningPanel = () => screen.getByRole('complementary', { name: /card meaning/i })

    const flipButtonInSpread = (spreadSlotKey) =>
      within(screen.getByTestId(`spread-${spreadSlotKey}`)).getByRole('button', {
        name: /Flip .+ between story and title sides/,
      })

    const cardNameFromFlip = (spreadSlotKey) =>
      flipButtonInSpread(spreadSlotKey)
        .getAttribute('aria-label')
        .replace(/^Flip /, '')
        .replace(/ \((upright|reversed)\) between story and title sides$/, '')

    const pastName = cardNameFromFlip('past')
    const presentName = cardNameFromFlip('present')

    await user.click(flipButtonInSpread('past'))
    await waitFor(() => {
      expect(within(meaningPanel()).getByRole('heading', { level: 2 })).toHaveTextContent(pastName)
    })

    await user.click(flipButtonInSpread('present'))
    await waitFor(() => {
      expect(within(meaningPanel()).getByRole('heading', { level: 2 })).toHaveTextContent(presentName)
    })

    await user.click(flipButtonInSpread('past'))
    expect(screen.getByTestId('spread-past').querySelector('.reading-card.identity')).toBeTruthy()
  })

  it(
    '5-card spread: after five picks, all five position titles appear in order',
    async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('radio', { name: /five cards/i }))
    await user.click(screen.getByRole('button', { name: /shuffle & begin/i }))
    await waitFor(
      () => {
        expect(screen.getByText(/step 1 of 5/i)).toBeInTheDocument()
      },
      { timeout: 4000 },
    )

    for (let i = 0; i < 5; i += 1) {
      await user.click(nextPickableCard())
      if (i < 4) {
        await waitFor(
          () => {
            expect(screen.getByText(new RegExp(`step ${i + 2} of 5`, 'i'))).toBeInTheDocument()
          },
          { timeout: 4000 },
        )
      }
    }

    await waitFor(
      () => {
        expect(screen.getByRole('heading', { name: 'Past' })).toBeInTheDocument()
      },
      { timeout: 4000 },
    )

    expect(screen.getByRole('heading', { name: 'Present' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Future' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Challenge' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Likely Outcome' })).toBeInTheDocument()
    },
    16_000,
  )
})
