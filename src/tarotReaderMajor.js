/** Holistic reader voice for Major Arcana — what the card means and what to do. */

const MAJOR_READER = {
  'The Fool': {
    upright:
      'You are at a threshold where something new wants to begin before you have every answer. The Fool is not recklessness for its own sake; it is willingness to learn in public. In practice this might look like starting a project before the plan is perfect, saying yes to an opportunity that scares you a little, or leaving a situation that has outgrown you. Ask yourself what you would try if embarrassment were not a factor. Take one honest step—not a dramatic leap—and let experience teach you what theory cannot.',
    reversed:
      'Pause before you treat impulse as destiny. Something may be pushing you toward a leap you have not actually prepared for—financially, emotionally, or in terms of timing. This is not a permanent “no”; it is a request to ground the urge. Name what you are avoiding by rushing, and what would need to be in place for a real beginning. A small, reversible experiment is wiser than a burn-the-bridges move right now.',
  },
  'The Magician': {
    upright:
      'You already have more resources than you are using. The Magician asks you to stop waiting for permission and to align what you know, what you can offer, and what you are willing to act on. This is a strong moment for pitching an idea, having the direct conversation, or finally using a skill you have kept in reserve. Choose one channel—speech, craft, study, or outreach—and put energy through it deliberately. Magic here means focused will, not fantasy.',
    reversed:
      'Scattered effort or performative confidence may be draining you. You might be overpromising, manipulating optics instead of building substance, or doubting yourself so much that you hide your real ability. Slow down and ask which tool actually matches the problem. Reconnect with one concrete skill and one honest intention. Authentic competence beats charisma when the reversed Magician appears.',
  },
  'The High Priestess': {
    upright:
      'Not everything needs to be spoken yet. The High Priestess points to knowledge that is still forming—gut sense, dreams, patterns you notice but cannot fully explain. Your job is to observe without forcing conclusions. Keep a journal, sleep on the decision, or wait until more of the picture surfaces. If you have been pushing for an immediate answer, this card legitimizes patience and inner listening as active strategy.',
    reversed:
      'You may be ignoring intuition in favor of noise, or keeping secrets that are now harming you. Alternatively, anxiety might be masquerading as “a sign.” Separate what you deeply know from what fear invents. If something has been unspoken too long—a boundary, a truth, a need for space—consider whether silence still serves you. Clarity does not always require drama; sometimes it requires one honest admission.',
  },
  'The Empress': {
    upright:
      'Nurture what is alive in your life—relationships, creative work, health, home, or a project that needs tending rather than forcing. The Empress rewards sensory presence and generous care. Ask where you can make conditions fertile instead of demanding instant results. This is excellent timing for rest, beauty, comfort, or investing in something you want to grow over months, not days.',
    reversed:
      'Neglect, depletion, or smothering may be blocking growth. You might be giving without replenishing yourself, or controlling outcomes so tightly that nothing can breathe. Look at where care has become obligation or where you have abandoned your own needs. Restore balance: one act of self-nourishment and one adjustment that gives someone—or something—appropriate space.',
  },
  'The Emperor': {
    upright:
      'Structure is your ally now. The Emperor asks for clear boundaries, fair rules, and leadership that protects what matters. This might mean making a decision you have postponed, documenting an agreement, or stepping into authority you have been reluctant to claim. Think architect, not tyrant: stable foundations, consistent follow-through, and accountability on all sides.',
    reversed:
      'Rigid control, ego, or chaos from absent leadership may be the issue. You could be rebelling against every rule—or enforcing rules that no longer fit. Examine whether power in this situation is used to serve safety or to dominate. If you are the one in charge, soften where flexibility is needed; if you are not, clarify what you will and will not accept.',
  },
  'The Hierophant': {
    upright:
      'Tradition, mentorship, and shared meaning can help here. The Hierophant does not demand blind conformity; it asks whether there is wisdom in a path others have walked—teaching, ceremony, professional guidance, or community standards. Consider learning from someone experienced, honoring a commitment, or aligning your actions with values you publicly stand for.',
    reversed:
      'You may need to question a rule, institution, or belief that no longer fits. Conformity for its own sake can stall growth. That does not mean rejecting all structure—it means discerning which teachings empower you and which merely control you. If you have been seeking external approval, this card supports finding your own ethical compass while staying respectful of others.',
  },
  'The Lovers': {
    upright:
      'A meaningful choice is on the table—often involving values, partnership, or alignment between head and heart. The Lovers are less about fairy-tale romance alone and more about integrity in connection: who you are when you commit, and whether your actions match what you say matters. Name the choice clearly. Choose the path that you can stand behind when no one is applauding.',
    reversed:
      'Misalignment, avoidance, or disharmony may be undermining trust—within a relationship or within yourself. You might be saying yes while resenting it, or split between two desires without honest negotiation. This card asks for repair through truth, not through grand gestures. If reconciliation is possible, start with one transparent conversation; if not, admit what compromise has cost you.',
  },
  'The Chariot': {
    upright:
      'Momentum is available if you unify your will. The Chariot is victory through discipline—holding the reins when emotions pull in different directions. Pick a direction, reduce distractions, and commit to forward motion despite friction. This is strong for travel, competition, or pushing a goal across the finish line, provided you are not running over people to win.',
    reversed:
      'Force without direction breeds burnout or conflict. You may be trying to control uncontrollable factors, or opposing impulses may be canceling each other out. Before accelerating, ask what you are actually trying to prove. Slow the pace, reconcile inner conflict, and choose a single priority. Sometimes the bravest move is to stop thrashing the reins.',
  },
  'Strength': {
    upright:
      'Gentle persistence will outperform brute force. Strength is courage that stays kind—toward yourself and others—while holding boundaries. You can meet fear, anger, or desire without being ruled by them. In practice: breathe before reacting, keep showing up, and trust that steady warmth can tame what shouting cannot.',
    reversed:
      'Self-doubt, harsh self-talk, or suppressed emotion may be leaking out as irritability or collapse. You might be white-knuckling control or, conversely, letting impulse run the show. Rebuild strength through compassion first—rest, honest feeling, and one boundary expressed calmly rather than explosively.',
  },
  'The Hermit': {
    upright:
      'Withdrawal for reflection is wise now. The Hermit is not permanent isolation; it is the lantern you carry into your own truth before re-entering the world. Step back from noise, seek solitude or mentorship, and ask what you actually believe separate from crowd opinion. Answers you find in this pause will guide the next chapter more reliably than outside validation.',
    reversed:
      'Loneliness, avoidance, or refusal to seek help may be keeping you stuck. You might be hiding when connection would heal you, or over-isolating until perspective warps. Reach toward one trusted person or practice. Solitude should clarify, not punish.',
  },
  'Wheel of Fortune': {
    upright:
      'Circumstances are shifting—often beyond full control. The Wheel reminds you that seasons change: what rises may fall, and what falls may rise. Ride the turn with adaptability rather than panic. Notice opportunity in transition, release superstition that you are uniquely cursed or blessed, and align your actions with what the moment actually offers.',
    reversed:
      'Resistance to change or repeating cycles may be the theme. You could be clinging to a peak that has passed or refusing to learn from a pattern that keeps returning. Ask what lesson keeps knocking. Small adjustments in habit or attitude now can prevent the same plot from replaying.',
  },
  'Justice': {
    upright:
      'Accountability and fairness are central. Justice asks for honest assessment: facts, consequences, and proportionate action. This is favorable for legal matters, contracts, and moral decisions if you are willing to see clearly. Remove bias where you can, document truth, and accept that equitable outcomes sometimes require difficult conversations.',
    reversed:
      'Distortion—self-deception, unfair treatment, or avoiding responsibility—may be blocking resolution. Examine whether you are rationalizing something you know is off. If you have been wronged, seek remedy without vendetta; if you have caused harm, make amends. Justice reversed heals through honesty, not through winning the argument.',
  },
  'The Hanged Man': {
    upright:
      'A deliberate pause reframes everything. The Hanged Man is surrender of old perspective—not defeat. You may need to stop pushing until you see the situation from another angle. Experiment with waiting, volunteering a sacrifice of ego, or letting a problem teach you instead of forcing a solution. Insight arrives when striving relaxes.',
    reversed:
      'Stagnation from martyrdom or refusal to let go may be costing you. You might be stuck in a pose of sacrifice without gaining wisdom, or resisting a pause that would actually help. Ask whether your “waiting” is spiritual or simply fear. If it is the latter, one small action breaks the spell.',
  },
  'Death': {
    upright:
      'Something is ending so something else can begin—and that is the whole message, not a literal doom. Death marks transformation: leaving a job, identity, relationship dynamic, or habit that has completed its cycle. Grief may be present; let it move through you without clinging to the corpse of what was. Your task is to participate honestly in the transition—pack what belongs to the new chapter, release what does not.',
    reversed:
      'You may be resisting an ending that has already happened in spirit, keeping a situation on life support. Denial prolongs pain. Name what you are afraid to lose, then ask what becomes possible if you stop pretending nothing has changed. Gentle closure beats slow decay.',
  },
  'Temperance': {
    upright:
      'Balance and integration are the medicine. Temperance blends opposites—work and rest, passion and patience, giving and receiving—into something sustainable. Avoid extremes; look for the middle path that actually works in your body and schedule. This is excellent for healing, creative collaboration, and gradual improvement rather than overnight overhaul.',
    reversed:
      'Excess, impatience, or inner conflict may be throwing you off center. You might be oscillating between all-or-nothing behavior. Identify one area where moderation would immediately help—sleep, spending, communication, substances—and practice a single adjustment consistently for a week.',
  },
  'The Devil': {
    upright:
      'Examine what has a hook in you—habit, desire, fear, status, or a relationship dynamic that trades freedom for comfort. The Devil is not evil external force; it is bondage you participate in, often because it delivers something immediate. Name the chain clearly. Awareness is the first cut; then choose one concrete step toward autonomy, even if desire does not vanish overnight.',
    reversed:
      'Liberation is possible, but it may feel uncomfortable at first. You are seeing through an illusion, breaking a toxic pattern, or reclaiming power you handed away. Support the release with structure—accountability, new routines, distance from triggers—so freedom lasts beyond the initial rush of insight.',
  },
  'The Tower': {
    upright:
      'A structure you relied on may collapse—or needs to—because it was built on false assumptions. The Tower is sudden clarity: revelation, breakup, job loss, exposed secret. It is traumatic and liberating at once. Do not rush to rebuild the same tower. Stabilize basics, tell the truth about what happened, and let the shake-up clear ground for something more honest.',
    reversed:
      'You might be delaying an inevitable reckoning or living with chronic instability just below the surface. Small cracks ignored become large breaks. Address the issue while you still have choice. Sometimes the reversed Tower is mercy—a chance to dismantle gently what would otherwise fall all at once.',
  },
  'The Star': {
    upright:
      'Hope after difficulty is real, not naive. The Star invites renewal—healing, inspiration, and quiet faith in a future worth tending. Pour energy into what restores you: art, nature, community, spiritual practice. Share your vision modestly; you do not need applause to keep believing. One sincere step toward the life you want is enough for today.',
    reversed:
      'Discouragement or disconnection from purpose may be dimming your inner light. You might be comparing your healing timeline to someone else’s highlight reel. Reconnect with small sources of wonder—a walk, a conversation, a creative impulse—and let hope be rebuilt grain by grain rather than demanded as a mood.',
  },
  'The Moon': {
    upright:
      'Not all is visible yet. The Moon walks the border of intuition and illusion—dreams, anxiety, secrets, the subconscious. Move carefully; gather more information before major commitments. Track what you feel and what evidence supports it. This is a time for gentle inquiry, therapy, journaling, and patience with ambiguity—not for paranoid certainty.',
    reversed:
      'Fog may be lifting, or fear may be distorting reality more than you realize. Secrets surfacing can bring relief. Distinguish intuition from projection by testing your assumptions in the daylight world. If confusion has dominated, one clarifying conversation or fact-check can anchor you.',
  },
  'The Sun': {
    upright:
      'Clarity, vitality, and honest joy are available. The Sun favors transparency—success you can share without hiding the cost, warmth that does not manipulate. Celebrate what is working, express appreciation, and let yourself be seen. Childlike delight is medicine here: play, creativity, and straightforward truth.',
    reversed:
      'Joy may be muted—temporary clouds, inflated ego, or difficulty receiving good news. Check whether pessimism is protective habit rather than accurate forecast. Reconnect with simple pleasures and people who reflect your worth back without agenda.',
  },
  'Judgement': {
    upright:
      'A calling or reckoning asks you to rise into a truer version of yourself. Judgement is awakening from autopilot—reviewing the past without drowning in it, hearing what life has been trying to tell you. Answer the call with action: amend what needs amending, forgive where possible, and step toward purpose even if your voice shakes.',
    reversed:
      'Self-judgment or refusal to learn from experience may be blocking renewal. You might be stuck in guilt, denial, or fear of visibility. The invitation is the same—wake up—but the path starts with self-forgiveness tight enough to allow movement. You cannot hear your calling while punishing yourself into paralysis.',
  },
  'The World': {
    upright:
      'Completion and integration—you are closing a major cycle with wholeness. The World celebrates arrival: goals met, lessons embodied, a chapter you can stand inside with integrity. Acknowledge how far you have come before sprinting to the next quest. Travel, graduation, publication, or spiritual maturity may be literal or symbolic.',
    reversed:
      'Something remains unfinished—a loose end preventing full closure. You may be rushing the ending or resisting the last lesson. Identify what still needs honoring or resolution, however small. Closing the circle properly frees you for the next Fool’s journey.',
  },
};

export function majorReaderGuidance(card, reversed) {
  const entry = MAJOR_READER[card.name];
  if (!entry) return '';
  return reversed ? entry.reversed : entry.upright;
}
