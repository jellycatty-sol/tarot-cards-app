import { majorReaderGuidance } from './tarotReaderMajor.js';
import { minorReaderGuidance } from './tarotReaderMinor.js';
import { positionReaderFor } from './tarotPositionReader.js';

export function readerGuidanceFor(card, reversed) {
  if (!card) return '';
  if (card.arcana?.toLowerCase() === 'major') return majorReaderGuidance(card, reversed);
  return minorReaderGuidance(card, reversed);
}

export { positionReaderFor };
