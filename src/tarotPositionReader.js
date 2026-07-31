/** One paragraph: how this spread position and this card shape each other. */

function realmPhrase(card) {
  if (card.arcana?.toLowerCase() === 'major') return 'a turning point on your larger life path';
  const realms = {
    Wands: 'will, passion, and action',
    Cups: 'feeling, relationship, and intuition',
    Swords: 'thought, truth, and conflict',
    Pentacles: 'work, body, and material life',
  };
  return realms[card.suit] || 'this area of life';
}

const POSITION_LENS = {
  past: {
    label: 'Past',
    role: 'shows what has already shaped the situation—habits, choices, and chapters that still echo today',
    uprightMeet:
      'read that history as the ground you are standing on: the card’s upright themes explain what was planted then and which roots still feed the present',
    reversedMeet:
      'suggest something from that chapter was left unfinished or misunderstood; the reversed themes show how an old pattern may still steer you from behind the scenes',
    vice:
      'Looking backward through this lens, ask what you learned then that still helps—and what you are ready to outgrow so the past stops dictating your next move',
  },
  present: {
    label: 'Present',
    role: 'names the live center of your question—the energy around you right now, not the story you wish were true',
    uprightMeet:
      'place the card’s upright message in the middle of the room: this is what is actively available, pressing, or true in this moment',
    reversedMeet:
      'show the same themes tangled or blocked; the reversed message is what you are wrestling with today, often just beneath the surface',
    vice:
      'Because this position is about immediacy, treat the card as a mirror for what needs attention this week—a conversation, a boundary, or a small step you keep postponing',
  },
  future: {
    label: 'Future',
    role: 'points toward where momentum is heading if nothing fundamental shifts',
    uprightMeet:
      'carry the upright themes forward as a likely trajectory—preparation now decides whether that arrival feels like reward or reckoning',
    reversedMeet:
      'warn that the reversed themes may become tomorrow’s complication unless you address them in the present',
    vice:
      'The future position does not remove your agency; it shows what you are growing toward. Adjust one habit or choice now and this card’s story changes with it',
  },
  challenge: {
    label: 'Challenge',
    role: 'names the friction you are meant to work with—the lesson inside the obstacle, not an enemy to defeat',
    uprightMeet:
      'frame the upright themes as the exact kind of snag that will teach you if you engage it honestly rather than bypassing it',
    reversedMeet:
      'suggest the real challenge may be internal—avoidance, misread signals, or fighting the wrong battle—while the reversed themes show where energy leaks',
    vice:
      'Challenge turns a general card meaning into a specific ask: what are you being invited to face, and what would “working with” this look like in practice',
  },
  outcome: {
    label: 'Likely Outcome',
    role: 'describes where the arc may settle if you integrate what the spread has shown',
    uprightMeet:
      'suggest the upright themes as the stance you grow into—closure as a way of living, not a single event',
    reversedMeet:
      'imply resolution may stay partial until the reversed lesson is addressed; the ending is still being written',
    vice:
      'Outcome is not fate written in stone. It is the card and position together saying: if you act on what you now understand, this is the tone you are likely to land in',
  },
};

export function positionReaderFor(card, positionKey, reversed, positionTitle) {
  const lens = POSITION_LENS[positionKey];
  const orient = reversed ? 'reversed' : 'upright';
  const realm = realmPhrase(card);

  if (!lens) {
    const title = positionTitle || positionKey;
    return `In the ${title} position, ${card.name} ${orient} meets your question through ${realm}. Consider how this placement sharpens or softens what the card is asking you to notice right now.`;
  }

  const title = positionTitle || lens.label;

  return `In the ${title} position, the spread ${lens.role}. With ${card.name} ${orient} here, ${reversed ? lens.reversedMeet : lens.uprightMeet}—especially around ${realm}. ${lens.vice}.`;
}
