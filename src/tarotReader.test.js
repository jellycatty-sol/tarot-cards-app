import { describe, it, expect } from 'vitest';
import { deck } from './tarotData.js';
import { readerGuidanceFor, positionReaderFor } from './tarotReader.js';

const LISTY_PATTERNS = [
  /Traditionally,/i,
  /In a reading it points to/i,
  /associated with still\b/i,
  /as still good/i,
  /traditionally associated with/i,
];

describe('tarotReader', () => {
  it('gives holistic upright guidance for a minor card', () => {
    const ace = deck.find((c) => c.name === 'Ace of Pentacles');
    const text = readerGuidanceFor(ace, false);
    expect(text).toMatch(/Ace of Pentacles/);
    expect(text).toMatch(/step|beginning|seed/i);
    expect(text.split('\n').length).toBe(1);
    expect(text.length).toBeGreaterThan(120);
  });

  it('gives actionable reversed guidance for Death', () => {
    const death = deck.find((c) => c.name === 'Death');
    const text = readerGuidanceFor(death, true);
    expect(text).toMatch(/resist|ending|denial/i);
    expect(text).toMatch(/[.!?]$/);
    expect(text).not.toMatch(/Fear of change, clinging/i);
  });

  it('reads King of Wands reversed without broken grammar', () => {
    const king = deck.find((c) => c.name === 'King of Wands');
    const text = readerGuidanceFor(king, true);
    expect(text).toMatch(/rigid|control|leadership/i);
    expect(text).not.toMatch(/associated with still/i);
  });

  it('weaves position context without repeating full card guidance', () => {
    const card = deck.find((c) => c.name === 'Three of Cups');
    const upright = readerGuidanceFor(card, false);
    const text = positionReaderFor(card, 'present', false, 'Present');
    expect(text).toMatch(/Present position/i);
    expect(text).toMatch(/Three of Cups upright/i);
    expect(text).not.toContain(upright);
  });

  it('every card has substantive reader guidance without list-stitch patterns', () => {
    const failures = [];
    for (const card of deck) {
      for (const reversed of [false, true]) {
        const text = readerGuidanceFor(card, reversed);
        if (text.length < 80) {
          failures.push(`${card.name} ${reversed ? 'reversed' : 'upright'}: too-short`);
        }
        for (const pattern of LISTY_PATTERNS) {
          if (pattern.test(text)) {
            failures.push(`${card.name} ${reversed ? 'reversed' : 'upright'}: listy`);
          }
        }
      }
    }
    expect(failures).toEqual([]);
  });
});
