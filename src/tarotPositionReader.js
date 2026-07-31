/** Reader voice for card + position + orientation — contextual “what this means here.” */

import { majorReaderGuidance } from './tarotReaderMajor.js';
import { minorReaderGuidance } from './tarotReaderMinor.js';

function readerText(card, reversed) {
  if (card.arcana?.toLowerCase() === 'major') return majorReaderGuidance(card, reversed);
  return minorReaderGuidance(card, reversed);
}

const POSITION_CONTEXT = {
  past: {
    upright:
      'In the Past position, this card describes the chapter that shaped today’s question—not as an excuse, but as context. ',
    reversed:
      'In the Past position reversed, something from earlier may be unfinished, misremembered, or still steering you from the shadows. ',
    closeUpright:
      ' You do not need to relive the whole story; notice which pattern from then you are still repeating—or wisely carrying forward.',
    closeReversed:
      ' Name what was never fully integrated so it stops running the show beneath your awareness.',
  },
  present: {
    upright:
      'In the Present position, this is the live weather around your question—the energy you are actually standing in, not the one you wish were true. ',
    reversed:
      'In the Present position reversed, the same themes are active but tangled—blocked, resisted, or turned inward. ',
    closeUpright:
      ' Meet what is real right now; your next useful move starts from this moment, not from fantasy.',
    closeReversed:
      ' Slow down and address what is stuck before trying to force the next chapter.',
  },
  future: {
    upright:
      'In the Future position, this points toward where momentum is heading if you stay on your current path. ',
    reversed:
      'In the Future position reversed, the trajectory can still change—often because what you avoid today becomes tomorrow’s complication. ',
    closeUpright:
      ' Preparation now shapes whether that arrival feels like reward or reckoning.',
    closeReversed:
      ' Adjust course while the story is still being written.',
  },
  challenge: {
    upright:
      'As Challenge, this card names the friction you must work with—not necessarily an enemy, but the lesson in the obstacle itself. ',
    reversed:
      'As Challenge reversed, the difficulty may be internalized, avoided, or misidentified—you might be fighting the wrong battle. ',
    closeUpright: ' Growth here comes from engaging the snag honestly rather than bypassing it.',
    closeReversed: ' Clarify what you are actually resisting before spending more energy.',
  },
  outcome: {
    upright:
      'As Likely Outcome, this suggests where the arc settles if you integrate the lesson above. ',
    reversed:
      'As Likely Outcome reversed, resolution may stay partial until the reversed lesson is addressed. ',
    closeUpright:
      ' The ending is less a single event than a stance you grow into—closure is possible when you act on what you now understand.',
    closeReversed:
      ' Full closure asks for the correction this card keeps pointing toward.',
  },
};

export function positionReaderFor(card, positionKey, reversed) {
  const ctx = POSITION_CONTEXT[positionKey];
  const guidance = readerText(card, reversed);
  if (!ctx) return guidance;

  const intro = reversed ? ctx.reversed : ctx.upright;
  const close = reversed ? ctx.closeReversed : ctx.closeUpright;

  return `${intro}${guidance}${close}`;
}
