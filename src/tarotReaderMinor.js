const SUIT_READER = {
  Wands: {
    realm: 'drive, creativity, and the courage to act',
    example: 'starting a project, speaking up, or reclaiming momentum you lost',
    imbalance: 'burnout, impatience, or forcing outcomes before they are ready',
  },
  Cups: {
    realm: 'feelings, bonds, and what the heart is trying to tell you',
    example: 'a vulnerable conversation, healing a rift, or honoring what you feel',
    imbalance: 'emotional overwhelm, avoidance, or mistaking fantasy for connection',
  },
  Swords: {
    realm: 'thoughts, truth, and the choices you make with a clear mind',
    example: 'naming the hard fact, setting a boundary, or changing a story you keep retelling',
    imbalance: 'anxiety, harsh self-talk, or conflict that cuts without healing',
  },
  Pentacles: {
    realm: 'work, body, money, and the practical life you are building',
    example: 'a budget, a health habit, a job decision, or investing in something that lasts',
    imbalance: 'scarcity fear, overwork, or neglecting the body for the spreadsheet',
  },
}

const RANK_READER = {
  Ace: {
    upright: ({ suit, realm, example }) =>
      `The Ace of ${suit} opens a real beginning in ${realm}. Something new is asking for your attention—not as a fantasy, but as a viable seed. You may feel it as excitement, restlessness, or a quiet knowing that the old chapter is too small. This card does not demand a grand leap; it asks for one honest step, such as ${example}. If you have been waiting for permission, consider that the invitation is already here.`,
    reversed: ({ suit, realm, imbalance }) =>
      `The Ace of ${suit} reversed suggests the beginning is present but blocked. The spark has not vanished—you may be doubting it, delaying it, or pouring energy elsewhere until the moment passes. Look for ${imbalance} as the likely culprit. Rather than forcing a false start, clear one obstacle: finish the loose end, name the fear, or protect a small window for what you actually want to grow.`,
  },
  Two: {
    upright: ({ suit, realm }) =>
      `The Two of ${suit} highlights a choice or partnership in ${realm}. Two paths, two people, or two feelings may be competing for your loyalty, and the tension is not a mistake—it is information. This card asks you to pause before committing and notice which option aligns with your values, not only your comfort. A good decision here is usually quieter than drama: mutual respect, clear terms, and willingness to meet in the middle.`,
    reversed: ({ suit, realm }) =>
      `The Two of ${suit} reversed often shows indecision or uneven give-and-take in ${realm}. You may be avoiding a choice because both options cost something, or staying in a dynamic that looks balanced but feels one-sided. Name what you are postponing. If a relationship or agreement cannot hold honest conversation, that is part of the reading too. Restore equilibrium with one boundary or one truthful question.`,
  },
  Three: {
    upright: ({ suit, realm, example }) =>
      `The Three of ${suit} brings early growth in ${realm}. Alliances, feedback, and small wins begin to compound when you let others contribute instead of carrying everything alone. Celebrate progress without assuming the work is finished—this is the expansion phase, not the harvest. Practical support matters now: collaborate, share credit, and keep doing the thing that is working, such as ${example}.`,
    reversed: ({ suit, realm }) =>
      `The Three of ${suit} reversed can mean scattered effort or misaligned teamwork in ${realm}. Plans may look busy but lack cohesion; enthusiasm may outpace structure. Check whether everyone is aiming at the same outcome, including you. Trim one distraction, clarify roles, or step back from a group that drains more than it builds. Growth returns when the foundation is honest.`,
  },
  Four: {
    upright: ({ suit, realm }) =>
      `The Four of ${suit} asks you to stabilize ${realm}. After motion or uncertainty, this card values rest, routine, and what already holds. That can look like saving resources, honoring commitments, or creating a sanctuary where you can think clearly. Stability is not stagnation unless you use it to hide. Use this pause to strengthen what matters so the next chapter has something solid to stand on.`,
    reversed: ({ suit, realm }) =>
      `The Four of ${suit} reversed often feels like restlessness beneath a still surface in ${realm}. You may be clinging to safety that has become confinement, or refusing change because the known feels easier. Ask what you are protecting—and at what cost. A small disruption now (a conversation, a schedule change, a risk you have postponed) may prevent a larger rupture later.`,
  },
  Five: {
    upright: ({ suit, realm }) =>
      `The Five of ${suit} names conflict or loss in ${realm} that still teaches. Something may not go your way; egos may clash; resources may feel scarce. The card does not glorify suffering—it asks what this friction reveals about your needs and limits. Stay dignified without pretending it does not hurt. Adapt where you must, and keep your integrity in the argument.`,
    reversed: ({ suit, realm }) =>
      `The Five of ${suit} reversed points toward recovery after strain in ${realm}. Old wounds may be ready to mend, or you may be tired of fighting battles that no longer serve you. Forgiveness here does not mean forgetting—it means releasing the grip of resentment so you can move. Choose repair where it is safe; walk away where it is not.`,
  },
  Six: {
    upright: ({ suit, realm, example }) =>
      `The Six of ${suit} favors harmony and forward movement in ${realm}. Help may arrive, memories may soothe, or fairness may be restored after a hard stretch. Receive goodwill without owing your future to the past. This is a good time to share credit, return a kindness, or let progress be gentle—like ${example}. Gratitude amplifies what is working.`,
    reversed: ({ suit, realm }) =>
      `The Six of ${suit} reversed warns against living in yesterday in ${realm}. Nostalgia, old favors, or “how it used to be” may be slowing necessary change. Appreciate the past without using it as an excuse to avoid the present. If progress feels uneven, check whether you are comparing today to an ideal that never fully existed.`,
  },
  Seven: {
    upright: ({ suit, realm }) =>
      `The Seven of ${suit} is the strategist’s card in ${realm}. Not everything deserves your energy; not every offer is sincere. Stand your ground while assessing the field—count what you have, name what you want, and protect your position without paranoia. Conviction backed by patience wins here more than dramatic moves.`,
    reversed: ({ suit, realm }) =>
      `The Seven of ${suit} reversed can show self-doubt or blurred boundaries in ${realm}. You may be second-guessing a path you already know is right, or letting others define the terms. Revisit your values and one non-negotiable. Clarity does not require aggression—just honesty about what you will and will not accept.`,
  },
  Eight: {
    upright: ({ suit, realm, example }) =>
      `The Eight of ${suit} signals focused momentum in ${realm}. Skills sharpen when you apply them consistently; messages and opportunities move faster when you stop multitasking the important thing. Commit to craft, follow through on promises, and let speed serve precision—not panic. Think ${example}: steady effort beats sporadic bursts.`,
    reversed: ({ suit, realm, imbalance }) =>
      `The Eight of ${suit} reversed often means stalled motion or unsustainable pace in ${realm}. You may be trapped by obligation, perfectionism, or ${imbalance}. Slow down enough to see the bottleneck. Sometimes the wise move is to finish one task completely, ask for help, or admit a method is not working and adjust.`,
  },
  Nine: {
    upright: ({ suit, realm }) =>
      `The Nine of ${suit} reflects hard-won resilience in ${realm}. You have endured more than you give yourself credit for, and wisdom is available if you pause to claim it. This is not the finish line, but it is a vantage point—use it to decide what still needs your strength and what you can release. Self-respect is appropriate here.`,
    reversed: ({ suit, realm }) =>
      `The Nine of ${suit} reversed can feel like exhaustion or private worry in ${realm}. The load may be real, but isolation can magnify it. Reach for one trusted person, one professional resource, or one boundary that protects your rest. Strength returns when you stop treating burnout as a personality flaw.`,
  },
  Ten: {
    upright: ({ suit, realm }) =>
      `The Ten of ${suit} brings culmination in ${realm}—for better or heavier than expected. A cycle completes: family, work, or emotional patterns reach a visible peak. Receive the result honestly. If it is abundant, share and steward it; if it is overwhelming, prioritize what is truly yours to carry and delegate or release the rest.`,
    reversed: ({ suit, realm }) =>
      `The Ten of ${suit} reversed suggests an ending resisted or a burden shared unevenly in ${realm}. The situation may be unsustainable even if it looks successful on paper. Name what must change before collapse forces it. A partial ending now—saying no, restructuring, asking for help—can prevent a harsher one later.`,
  },
  Page: {
    upright: ({ suit, realm, example }) =>
      `The Page of ${suit} arrives as a student and messenger in ${realm}. Curiosity, news, or a younger energy may enter the picture—perhaps in you, perhaps in someone else. Stay teachable without giving away your authority. Explore ideas, take a class, ask questions. A small experiment like ${example} can open a door the “serious” plan would miss.`,
    reversed: ({ suit, realm }) =>
      `The Page of ${suit} reversed can signal mixed messages or immaturity in ${realm}. Gossip, flaky plans, or fear of looking foolish may cloud judgment. Verify before you commit, and notice where you are performing confidence instead of building skill. Ground learning in one concrete action rather than endless research.`,
  },
  Knight: {
    upright: ({ suit, realm, example }) =>
      `The Knight of ${suit} charges into ${realm} with mission energy. Pursuit is active—romance, career, truth, or change does not wait politely. Channel the drive with direction: know what you are riding toward and what you will not trample to get there. Bold moves work when paired with accountability, such as ${example}.`,
    reversed: ({ suit, realm, imbalance }) =>
      `The Knight of ${suit} reversed warns of reckless haste or stalled pursuit in ${realm}. You may be all accelerator and no steering, or frozen after a false start. Slow the charge, repair what was bruised in the rush, or break the quest into one next step. Passion without ${imbalance} becomes sustainable again.`,
  },
  Queen: {
    upright: ({ suit, realm }) =>
      `The Queen of ${suit} embodies mature mastery in ${realm}. She reads the room, tends what matters, and leads without needing to dominate. This card invites you to trust your inner authority—nurture, discern, and set tone by example. Care for yourself as seriously as you care for the work or people you love.`,
    reversed: ({ suit, realm }) =>
      `The Queen of ${suit} reversed may show depleted caregiving or mood-driven choices in ${realm}. You might be overgiving, withholding, or using emotion to control outcomes. Restore balance by meeting your own needs first, then offering from overflow. Boundaries are part of wisdom, not a failure of love.`,
  },
  King: {
    upright: ({ suit, realm, example }) =>
      `The King of ${suit} holds executive responsibility in ${realm}. Decisions now affect more than mood—they shape structure, reputation, and long-term stability. Lead with fairness and competence; delegate what is not yours to micromanage. This is a time to act like the adult in the room, for example by ${example}.`,
    reversed: ({ suit, realm }) =>
      `The King of ${suit} reversed can show rigid control or weak leadership in ${realm}. Authority may be misused—through domination, avoidance, or rules that serve ego more than truth. Examine where power has become fear in disguise. Restore integrity with one transparent decision and willingness to listen.`,
  },
}

export const minorReaderGuidance = (card, reversed = false) => {
  const rank = card.name.split(' of ')[0]
  const suit = card.suit
  const suitInfo = SUIT_READER[suit]
  const rankInfo = RANK_READER[rank]
  if (!suitInfo || !rankInfo) {
    return reversed ? card.reversedMeaning : card.uprightMeaning
  }

  const ctx = {
    suit,
    realm: suitInfo.realm,
    example: suitInfo.example,
    imbalance: suitInfo.imbalance,
  }

  return reversed ? rankInfo.reversed(ctx) : rankInfo.upright(ctx)
}
