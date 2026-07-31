/**
 * Minor arcana — grimoire text paraphrased from A. E. Waite, *The Pictorial Key to the Tarot*
 * (1911), Part III per-card pages — public domain. Plain-language restatement of Waite’s
 * divinatory allocations (not new symbolism).
 * https://www.sacred-texts.com/tarot/pkt/index.htm
 */
import { MINOR_BOOK_MEANINGS_PART_A } from './tarotMinorBook.part-a.js'
import { MINOR_BOOK_MEANINGS_PART_B } from './tarotMinorBook.part-b.js'

export const MINOR_BOOK_MEANINGS = {
  ...MINOR_BOOK_MEANINGS_PART_A,
  ...MINOR_BOOK_MEANINGS_PART_B,
}
