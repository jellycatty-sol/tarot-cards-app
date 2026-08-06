# Digital Fae Tarot — Requested Changes & Full Grimoire

Document of everything requested in the product chat, plus the full app-facing copy and every upright/reversed reader paragraph currently shipping on `main` (release **v1.0.13**).

---

## Part 1 — Changes requested in chat

### Card display & interaction

1. Tap a card’s picture to open artwork up close (fullscreen viewer).
2. Viewer has **Flip card** and **Exit** (no auto-close timer).
3. Spread always shows **front art**; name side only appears when you flip inside the viewer.
4. Disable pinch / gesture zoom in the card viewer.
5. Reversed cards must **not** appear upside down — show a **REVERSED** label only.
6. Reversed odds: about **1 in 3** per card, with **at least one reversed** card in every spread.

### Grimoire / reading voice (app as the tarot reader)

7. Replace stitched keyword / bullet-style paragraphs with **holistic reader voice**: what the card means, whether something needs to change, concrete examples, and what the querent should do.
8. Exactly **three sections** under each card:
   - **Upright**
   - **Reversed**
   - **Spread position** (Past / Present / Future / Challenge / Likely Outcome) — how the position and the card shape each other
9. **No** keywords row, no highlighted/muted extra blocks, no duplicate “Your reading” section.
10. Under the card name, show: **For this reading, read the 'upright' section.** or **…'reversed' section.** (wording is *For*, not *In*).
11. **Next** button at the bottom of the grimoire to step through each card’s description in spread order (wraps to the first after the last).

### App flow & chrome

12. Remove the **optional question** field from the landing / layout page.
13. Exit confirmation popup: **Do you want to exit?** with three buttons:
    - **No, go back** — dismiss and stay on the current spread / picking screen
    - **No, take me to homepage** — return to landing (spread chooser)
    - **Exit** — quit the application completely  
    Triggered by session **Exit** and the Android hardware back button (back closes the card viewer first if it is open).

### Branding

14. App icon: magenta background with lavender fairy silhouette (web + Android launcher).

### Builds, size & shipping

15. Rebuild Android APKs as features land; ship as `Digital-Fae-Tarot-<version>.apk`.
16. Shrink the install while keeping all cards and features (card art converted from large PNGs to mobile WebP) — ~520 MB → ~35 MB.
17. Push to GitHub and **merge into `main`**.

### Clarifying questions answered in chat (not product features)

- What “reader voice copy” means (reader-style paragraphs vs keyword lists).
- Whether most Android phones already include an APK installer (yes — system Package Installer; may need “install unknown apps” permission).

---

## Part 2 — App UI copy (as shipped)

### Landing

- **Title:** Digital Fae Tarot Deck  
- **Tagline:** Full fae deck — choose a spread, shuffle, and trust what you pick. Cards may fall upright or reversed; the old meanings still hold.  
- **Section:** Reading layout  
- **Subcopy:** How many doors do you open?  
- **Spread options:** Three cards (Past · Present · Future) / Five cards (Past · Present · Future · Challenge · Likely Outcome)  
- Primary action: shuffle & begin (session starts; no optional question field)

### During a reading (session)

- Compact title: Digital Fae Tarot Deck  
- Subtitle: The cards are cast  
- Buttons: **Exit**, **New reading**  
- Shuffle status: Shuffling the deck…  
- Pick status: step *n* of *m*  
- After reveal, reading hint: Tap the card picture to open it up close. Use Flip card to see the name side, and Exit when you're done. The grimoire follows whichever card you open.  
- **Copy reading** / Copied  

### Card viewer

- Buttons: **Flip card**, **Exit**  
- Reversed mark on art / identity: **REVERSED**

### Grimoire panel

- Empty state title: Your reading  
- Empty state body: Tap a card's picture to open it up close, or use **Next** below to walk through each card's meaning.  
- When a card is selected:
  - Title = card name  
  - Orientation line: **For this reading, read the 'upright' section.** / **…'reversed' section.**  
  - Sections: **Upright**, **Reversed**, then the position title (**Past**, **Present**, **Future**, **Challenge**, or **Likely Outcome**)  
  - Bottom button: **Next**

### Exit dialog

- Title: Do you want to exit?  
- Buttons: **No, go back** · **No, take me to homepage** · **Exit**

### Spread position titles

| Key | Title shown |
| --- | --- |
| past | Past |
| present | Present |
| future | Future |
| challenge | Challenge |
| outcome | Likely Outcome |

---

## Part 3 — Full grimoire writings

Source of truth in code (`main`):

- Majors: `src/tarotReaderMajor.js` (hand-written per card)
- Minors: `src/tarotReaderMinor.js` (rank × suit templates expanded below for all 56 minors)
- Position frames: `src/tarotPositionReader.js`


## Major Arcana — full upright & reversed readings


### The Fool

**Upright**

You are at a threshold where something new wants to begin before you have every answer. The Fool is not recklessness for its own sake; it is willingness to learn in public. In practice this might look like starting a project before the plan is perfect, saying yes to an opportunity that scares you a little, or leaving a situation that has outgrown you. Ask yourself what you would try if embarrassment were not a factor. Take one honest step—not a dramatic leap—and let experience teach you what theory cannot.

**Reversed**

Pause before you treat impulse as destiny. Something may be pushing you toward a leap you have not actually prepared for—financially, emotionally, or in terms of timing. This is not a permanent “no”; it is a request to ground the urge. Name what you are avoiding by rushing, and what would need to be in place for a real beginning. A small, reversible experiment is wiser than a burn-the-bridges move right now.


### The Magician

**Upright**

You already have more resources than you are using. The Magician asks you to stop waiting for permission and to align what you know, what you can offer, and what you are willing to act on. This is a strong moment for pitching an idea, having the direct conversation, or finally using a skill you have kept in reserve. Choose one channel—speech, craft, study, or outreach—and put energy through it deliberately. Magic here means focused will, not fantasy.

**Reversed**

Scattered effort or performative confidence may be draining you. You might be overpromising, manipulating optics instead of building substance, or doubting yourself so much that you hide your real ability. Slow down and ask which tool actually matches the problem. Reconnect with one concrete skill and one honest intention. Authentic competence beats charisma when the reversed Magician appears.


### The High Priestess

**Upright**

Not everything needs to be spoken yet. The High Priestess points to knowledge that is still forming—gut sense, dreams, patterns you notice but cannot fully explain. Your job is to observe without forcing conclusions. Keep a journal, sleep on the decision, or wait until more of the picture surfaces. If you have been pushing for an immediate answer, this card legitimizes patience and inner listening as active strategy.

**Reversed**

You may be ignoring intuition in favor of noise, or keeping secrets that are now harming you. Alternatively, anxiety might be masquerading as “a sign.” Separate what you deeply know from what fear invents. If something has been unspoken too long—a boundary, a truth, a need for space—consider whether silence still serves you. Clarity does not always require drama; sometimes it requires one honest admission.


### The Empress

**Upright**

Nurture what is alive in your life—relationships, creative work, health, home, or a project that needs tending rather than forcing. The Empress rewards sensory presence and generous care. Ask where you can make conditions fertile instead of demanding instant results. This is excellent timing for rest, beauty, comfort, or investing in something you want to grow over months, not days.

**Reversed**

Neglect, depletion, or smothering may be blocking growth. You might be giving without replenishing yourself, or controlling outcomes so tightly that nothing can breathe. Look at where care has become obligation or where you have abandoned your own needs. Restore balance: one act of self-nourishment and one adjustment that gives someone—or something—appropriate space.


### The Emperor

**Upright**

Structure is your ally now. The Emperor asks for clear boundaries, fair rules, and leadership that protects what matters. This might mean making a decision you have postponed, documenting an agreement, or stepping into authority you have been reluctant to claim. Think architect, not tyrant: stable foundations, consistent follow-through, and accountability on all sides.

**Reversed**

Rigid control, ego, or chaos from absent leadership may be the issue. You could be rebelling against every rule—or enforcing rules that no longer fit. Examine whether power in this situation is used to serve safety or to dominate. If you are the one in charge, soften where flexibility is needed; if you are not, clarify what you will and will not accept.


### The Hierophant

**Upright**

Tradition, mentorship, and shared meaning can help here. The Hierophant does not demand blind conformity; it asks whether there is wisdom in a path others have walked—teaching, ceremony, professional guidance, or community standards. Consider learning from someone experienced, honoring a commitment, or aligning your actions with values you publicly stand for.

**Reversed**

You may need to question a rule, institution, or belief that no longer fits. Conformity for its own sake can stall growth. That does not mean rejecting all structure—it means discerning which teachings empower you and which merely control you. If you have been seeking external approval, this card supports finding your own ethical compass while staying respectful of others.


### The Lovers

**Upright**

A meaningful choice is on the table—often involving values, partnership, or alignment between head and heart. The Lovers are less about fairy-tale romance alone and more about integrity in connection: who you are when you commit, and whether your actions match what you say matters. Name the choice clearly. Choose the path that you can stand behind when no one is applauding.

**Reversed**

Misalignment, avoidance, or disharmony may be undermining trust—within a relationship or within yourself. You might be saying yes while resenting it, or split between two desires without honest negotiation. This card asks for repair through truth, not through grand gestures. If reconciliation is possible, start with one transparent conversation; if not, admit what compromise has cost you.


### The Chariot

**Upright**

Momentum is available if you unify your will. The Chariot is victory through discipline—holding the reins when emotions pull in different directions. Pick a direction, reduce distractions, and commit to forward motion despite friction. This is strong for travel, competition, or pushing a goal across the finish line, provided you are not running over people to win.

**Reversed**

Force without direction breeds burnout or conflict. You may be trying to control uncontrollable factors, or opposing impulses may be canceling each other out. Before accelerating, ask what you are actually trying to prove. Slow the pace, reconcile inner conflict, and choose a single priority. Sometimes the bravest move is to stop thrashing the reins.


### Strength

**Upright**

Gentle persistence will outperform brute force. Strength is courage that stays kind—toward yourself and others—while holding boundaries. You can meet fear, anger, or desire without being ruled by them. In practice: breathe before reacting, keep showing up, and trust that steady warmth can tame what shouting cannot.

**Reversed**

Self-doubt, harsh self-talk, or suppressed emotion may be leaking out as irritability or collapse. You might be white-knuckling control or, conversely, letting impulse run the show. Rebuild strength through compassion first—rest, honest feeling, and one boundary expressed calmly rather than explosively.


### The Hermit

**Upright**

Withdrawal for reflection is wise now. The Hermit is not permanent isolation; it is the lantern you carry into your own truth before re-entering the world. Step back from noise, seek solitude or mentorship, and ask what you actually believe separate from crowd opinion. Answers you find in this pause will guide the next chapter more reliably than outside validation.

**Reversed**

Loneliness, avoidance, or refusal to seek help may be keeping you stuck. You might be hiding when connection would heal you, or over-isolating until perspective warps. Reach toward one trusted person or practice. Solitude should clarify, not punish.


### Wheel of Fortune

**Upright**

Circumstances are shifting—often beyond full control. The Wheel reminds you that seasons change: what rises may fall, and what falls may rise. Ride the turn with adaptability rather than panic. Notice opportunity in transition, release superstition that you are uniquely cursed or blessed, and align your actions with what the moment actually offers.

**Reversed**

Resistance to change or repeating cycles may be the theme. You could be clinging to a peak that has passed or refusing to learn from a pattern that keeps returning. Ask what lesson keeps knocking. Small adjustments in habit or attitude now can prevent the same plot from replaying.


### Justice

**Upright**

Accountability and fairness are central. Justice asks for honest assessment: facts, consequences, and proportionate action. This is favorable for legal matters, contracts, and moral decisions if you are willing to see clearly. Remove bias where you can, document truth, and accept that equitable outcomes sometimes require difficult conversations.

**Reversed**

Distortion—self-deception, unfair treatment, or avoiding responsibility—may be blocking resolution. Examine whether you are rationalizing something you know is off. If you have been wronged, seek remedy without vendetta; if you have caused harm, make amends. Justice reversed heals through honesty, not through winning the argument.


### The Hanged Man

**Upright**

A deliberate pause reframes everything. The Hanged Man is surrender of old perspective—not defeat. You may need to stop pushing until you see the situation from another angle. Experiment with waiting, volunteering a sacrifice of ego, or letting a problem teach you instead of forcing a solution. Insight arrives when striving relaxes.

**Reversed**

Stagnation from martyrdom or refusal to let go may be costing you. You might be stuck in a pose of sacrifice without gaining wisdom, or resisting a pause that would actually help. Ask whether your “waiting” is spiritual or simply fear. If it is the latter, one small action breaks the spell.


### Death

**Upright**

Something is ending so something else can begin—and that is the whole message, not a literal doom. Death marks transformation: leaving a job, identity, relationship dynamic, or habit that has completed its cycle. Grief may be present; let it move through you without clinging to the corpse of what was. Your task is to participate honestly in the transition—pack what belongs to the new chapter, release what does not.

**Reversed**

You may be resisting an ending that has already happened in spirit, keeping a situation on life support. Denial prolongs pain. Name what you are afraid to lose, then ask what becomes possible if you stop pretending nothing has changed. Gentle closure beats slow decay.


### Temperance

**Upright**

Balance and integration are the medicine. Temperance blends opposites—work and rest, passion and patience, giving and receiving—into something sustainable. Avoid extremes; look for the middle path that actually works in your body and schedule. This is excellent for healing, creative collaboration, and gradual improvement rather than overnight overhaul.

**Reversed**

Excess, impatience, or inner conflict may be throwing you off center. You might be oscillating between all-or-nothing behavior. Identify one area where moderation would immediately help—sleep, spending, communication, substances—and practice a single adjustment consistently for a week.


### The Devil

**Upright**

Examine what has a hook in you—habit, desire, fear, status, or a relationship dynamic that trades freedom for comfort. The Devil is not evil external force; it is bondage you participate in, often because it delivers something immediate. Name the chain clearly. Awareness is the first cut; then choose one concrete step toward autonomy, even if desire does not vanish overnight.

**Reversed**

Liberation is possible, but it may feel uncomfortable at first. You are seeing through an illusion, breaking a toxic pattern, or reclaiming power you handed away. Support the release with structure—accountability, new routines, distance from triggers—so freedom lasts beyond the initial rush of insight.


### The Tower

**Upright**

A structure you relied on may collapse—or needs to—because it was built on false assumptions. The Tower is sudden clarity: revelation, breakup, job loss, exposed secret. It is traumatic and liberating at once. Do not rush to rebuild the same tower. Stabilize basics, tell the truth about what happened, and let the shake-up clear ground for something more honest.

**Reversed**

You might be delaying an inevitable reckoning or living with chronic instability just below the surface. Small cracks ignored become large breaks. Address the issue while you still have choice. Sometimes the reversed Tower is mercy—a chance to dismantle gently what would otherwise fall all at once.


### The Star

**Upright**

Hope after difficulty is real, not naive. The Star invites renewal—healing, inspiration, and quiet faith in a future worth tending. Pour energy into what restores you: art, nature, community, spiritual practice. Share your vision modestly; you do not need applause to keep believing. One sincere step toward the life you want is enough for today.

**Reversed**

Discouragement or disconnection from purpose may be dimming your inner light. You might be comparing your healing timeline to someone else’s highlight reel. Reconnect with small sources of wonder—a walk, a conversation, a creative impulse—and let hope be rebuilt grain by grain rather than demanded as a mood.


### The Moon

**Upright**

Not all is visible yet. The Moon walks the border of intuition and illusion—dreams, anxiety, secrets, the subconscious. Move carefully; gather more information before major commitments. Track what you feel and what evidence supports it. This is a time for gentle inquiry, therapy, journaling, and patience with ambiguity—not for paranoid certainty.

**Reversed**

Fog may be lifting, or fear may be distorting reality more than you realize. Secrets surfacing can bring relief. Distinguish intuition from projection by testing your assumptions in the daylight world. If confusion has dominated, one clarifying conversation or fact-check can anchor you.


### The Sun

**Upright**

Clarity, vitality, and honest joy are available. The Sun favors transparency—success you can share without hiding the cost, warmth that does not manipulate. Celebrate what is working, express appreciation, and let yourself be seen. Childlike delight is medicine here: play, creativity, and straightforward truth.

**Reversed**

Joy may be muted—temporary clouds, inflated ego, or difficulty receiving good news. Check whether pessimism is protective habit rather than accurate forecast. Reconnect with simple pleasures and people who reflect your worth back without agenda.


### Judgement

**Upright**

A calling or reckoning asks you to rise into a truer version of yourself. Judgement is awakening from autopilot—reviewing the past without drowning in it, hearing what life has been trying to tell you. Answer the call with action: amend what needs amending, forgive where possible, and step toward purpose even if your voice shakes.

**Reversed**

Self-judgment or refusal to learn from experience may be blocking renewal. You might be stuck in guilt, denial, or fear of visibility. The invitation is the same—wake up—but the path starts with self-forgiveness tight enough to allow movement. You cannot hear your calling while punishing yourself into paralysis.


### The World

**Upright**

Completion and integration—you are closing a major cycle with wholeness. The World celebrates arrival: goals met, lessons embodied, a chapter you can stand inside with integrity. Acknowledge how far you have come before sprinting to the next quest. Travel, graduation, publication, or spiritual maturity may be literal or symbolic.

**Reversed**

Something remains unfinished—a loose end preventing full closure. You may be rushing the ending or resisting the last lesson. Identify what still needs honoring or resolution, however small. Closing the circle properly frees you for the next Fool’s journey.


## Minor Arcana — full upright & reversed readings


### Wands


#### Ace of Wands

**Upright**

The Ace of Wands opens a real beginning in drive, creativity, and the courage to act. Something new is asking for your attention—not as a fantasy, but as a viable seed. You may feel it as excitement, restlessness, or a quiet knowing that the old chapter is too small. This card does not demand a grand leap; it asks for one honest step, such as starting a project, speaking up, or reclaiming momentum you lost. If you have been waiting for permission, consider that the invitation is already here.

**Reversed**

The Ace of Wands reversed suggests the beginning is present but blocked. The spark has not vanished—you may be doubting it, delaying it, or pouring energy elsewhere until the moment passes. Look for burnout, impatience, or forcing outcomes before they are ready as the likely culprit. Rather than forcing a false start, clear one obstacle: finish the loose end, name the fear, or protect a small window for what you actually want to grow.


#### Two of Wands

**Upright**

The Two of Wands highlights a choice or partnership in drive, creativity, and the courage to act. Two paths, two people, or two feelings may be competing for your loyalty, and the tension is not a mistake—it is information. This card asks you to pause before committing and notice which option aligns with your values, not only your comfort. A good decision here is usually quieter than drama: mutual respect, clear terms, and willingness to meet in the middle.

**Reversed**

The Two of Wands reversed often shows indecision or uneven give-and-take in drive, creativity, and the courage to act. You may be avoiding a choice because both options cost something, or staying in a dynamic that looks balanced but feels one-sided. Name what you are postponing. If a relationship or agreement cannot hold honest conversation, that is part of the reading too. Restore equilibrium with one boundary or one truthful question.


#### Three of Wands

**Upright**

The Three of Wands brings early growth in drive, creativity, and the courage to act. Alliances, feedback, and small wins begin to compound when you let others contribute instead of carrying everything alone. Celebrate progress without assuming the work is finished—this is the expansion phase, not the harvest. Practical support matters now: collaborate, share credit, and keep doing the thing that is working, such as starting a project, speaking up, or reclaiming momentum you lost.

**Reversed**

The Three of Wands reversed can mean scattered effort or misaligned teamwork in drive, creativity, and the courage to act. Plans may look busy but lack cohesion; enthusiasm may outpace structure. Check whether everyone is aiming at the same outcome, including you. Trim one distraction, clarify roles, or step back from a group that drains more than it builds. Growth returns when the foundation is honest.


#### Four of Wands

**Upright**

The Four of Wands asks you to stabilize drive, creativity, and the courage to act. After motion or uncertainty, this card values rest, routine, and what already holds. That can look like saving resources, honoring commitments, or creating a sanctuary where you can think clearly. Stability is not stagnation unless you use it to hide. Use this pause to strengthen what matters so the next chapter has something solid to stand on.

**Reversed**

The Four of Wands reversed often feels like restlessness beneath a still surface in drive, creativity, and the courage to act. You may be clinging to safety that has become confinement, or refusing change because the known feels easier. Ask what you are protecting—and at what cost. A small disruption now (a conversation, a schedule change, a risk you have postponed) may prevent a larger rupture later.


#### Five of Wands

**Upright**

The Five of Wands names conflict or loss in drive, creativity, and the courage to act that still teaches. Something may not go your way; egos may clash; resources may feel scarce. The card does not glorify suffering—it asks what this friction reveals about your needs and limits. Stay dignified without pretending it does not hurt. Adapt where you must, and keep your integrity in the argument.

**Reversed**

The Five of Wands reversed points toward recovery after strain in drive, creativity, and the courage to act. Old wounds may be ready to mend, or you may be tired of fighting battles that no longer serve you. Forgiveness here does not mean forgetting—it means releasing the grip of resentment so you can move. Choose repair where it is safe; walk away where it is not.


#### Six of Wands

**Upright**

The Six of Wands favors harmony and forward movement in drive, creativity, and the courage to act. Help may arrive, memories may soothe, or fairness may be restored after a hard stretch. Receive goodwill without owing your future to the past. This is a good time to share credit, return a kindness, or let progress be gentle—like starting a project, speaking up, or reclaiming momentum you lost. Gratitude amplifies what is working.

**Reversed**

The Six of Wands reversed warns against living in yesterday in drive, creativity, and the courage to act. Nostalgia, old favors, or “how it used to be” may be slowing necessary change. Appreciate the past without using it as an excuse to avoid the present. If progress feels uneven, check whether you are comparing today to an ideal that never fully existed.


#### Seven of Wands

**Upright**

The Seven of Wands is the strategist’s card in drive, creativity, and the courage to act. Not everything deserves your energy; not every offer is sincere. Stand your ground while assessing the field—count what you have, name what you want, and protect your position without paranoia. Conviction backed by patience wins here more than dramatic moves.

**Reversed**

The Seven of Wands reversed can show self-doubt or blurred boundaries in drive, creativity, and the courage to act. You may be second-guessing a path you already know is right, or letting others define the terms. Revisit your values and one non-negotiable. Clarity does not require aggression—just honesty about what you will and will not accept.


#### Eight of Wands

**Upright**

The Eight of Wands signals focused momentum in drive, creativity, and the courage to act. Skills sharpen when you apply them consistently; messages and opportunities move faster when you stop multitasking the important thing. Commit to craft, follow through on promises, and let speed serve precision—not panic. Think starting a project, speaking up, or reclaiming momentum you lost: steady effort beats sporadic bursts.

**Reversed**

The Eight of Wands reversed often means stalled motion or unsustainable pace in drive, creativity, and the courage to act. You may be trapped by obligation, perfectionism, or burnout, impatience, or forcing outcomes before they are ready. Slow down enough to see the bottleneck. Sometimes the wise move is to finish one task completely, ask for help, or admit a method is not working and adjust.


#### Nine of Wands

**Upright**

The Nine of Wands reflects hard-won resilience in drive, creativity, and the courage to act. You have endured more than you give yourself credit for, and wisdom is available if you pause to claim it. This is not the finish line, but it is a vantage point—use it to decide what still needs your strength and what you can release. Self-respect is appropriate here.

**Reversed**

The Nine of Wands reversed can feel like exhaustion or private worry in drive, creativity, and the courage to act. The load may be real, but isolation can magnify it. Reach for one trusted person, one professional resource, or one boundary that protects your rest. Strength returns when you stop treating burnout as a personality flaw.


#### Ten of Wands

**Upright**

The Ten of Wands brings culmination in drive, creativity, and the courage to act—for better or heavier than expected. A cycle completes: family, work, or emotional patterns reach a visible peak. Receive the result honestly. If it is abundant, share and steward it; if it is overwhelming, prioritize what is truly yours to carry and delegate or release the rest.

**Reversed**

The Ten of Wands reversed suggests an ending resisted or a burden shared unevenly in drive, creativity, and the courage to act. The situation may be unsustainable even if it looks successful on paper. Name what must change before collapse forces it. A partial ending now—saying no, restructuring, asking for help—can prevent a harsher one later.


#### Page of Wands

**Upright**

The Page of Wands arrives as a student and messenger in drive, creativity, and the courage to act. Curiosity, news, or a younger energy may enter the picture—perhaps in you, perhaps in someone else. Stay teachable without giving away your authority. Explore ideas, take a class, ask questions. A small experiment like starting a project, speaking up, or reclaiming momentum you lost can open a door the “serious” plan would miss.

**Reversed**

The Page of Wands reversed can signal mixed messages or immaturity in drive, creativity, and the courage to act. Gossip, flaky plans, or fear of looking foolish may cloud judgment. Verify before you commit, and notice where you are performing confidence instead of building skill. Ground learning in one concrete action rather than endless research.


#### Knight of Wands

**Upright**

The Knight of Wands charges into drive, creativity, and the courage to act with mission energy. Pursuit is active—romance, career, truth, or change does not wait politely. Channel the drive with direction: know what you are riding toward and what you will not trample to get there. Bold moves work when paired with accountability, such as starting a project, speaking up, or reclaiming momentum you lost.

**Reversed**

The Knight of Wands reversed warns of reckless haste or stalled pursuit in drive, creativity, and the courage to act. You may be all accelerator and no steering, or frozen after a false start. Slow the charge, repair what was bruised in the rush, or break the quest into one next step. Passion without burnout, impatience, or forcing outcomes before they are ready becomes sustainable again.


#### Queen of Wands

**Upright**

The Queen of Wands embodies mature mastery in drive, creativity, and the courage to act. She reads the room, tends what matters, and leads without needing to dominate. This card invites you to trust your inner authority—nurture, discern, and set tone by example. Care for yourself as seriously as you care for the work or people you love.

**Reversed**

The Queen of Wands reversed may show depleted caregiving or mood-driven choices in drive, creativity, and the courage to act. You might be overgiving, withholding, or using emotion to control outcomes. Restore balance by meeting your own needs first, then offering from overflow. Boundaries are part of wisdom, not a failure of love.


#### King of Wands

**Upright**

The King of Wands holds executive responsibility in drive, creativity, and the courage to act. Decisions now affect more than mood—they shape structure, reputation, and long-term stability. Lead with fairness and competence; delegate what is not yours to micromanage. This is a time to act like the adult in the room, for example by starting a project, speaking up, or reclaiming momentum you lost.

**Reversed**

The King of Wands reversed can show rigid control or weak leadership in drive, creativity, and the courage to act. Authority may be misused—through domination, avoidance, or rules that serve ego more than truth. Examine where power has become fear in disguise. Restore integrity with one transparent decision and willingness to listen.


### Cups


#### Ace of Cups

**Upright**

The Ace of Cups opens a real beginning in feelings, bonds, and what the heart is trying to tell you. Something new is asking for your attention—not as a fantasy, but as a viable seed. You may feel it as excitement, restlessness, or a quiet knowing that the old chapter is too small. This card does not demand a grand leap; it asks for one honest step, such as a vulnerable conversation, healing a rift, or honoring what you feel. If you have been waiting for permission, consider that the invitation is already here.

**Reversed**

The Ace of Cups reversed suggests the beginning is present but blocked. The spark has not vanished—you may be doubting it, delaying it, or pouring energy elsewhere until the moment passes. Look for emotional overwhelm, avoidance, or mistaking fantasy for connection as the likely culprit. Rather than forcing a false start, clear one obstacle: finish the loose end, name the fear, or protect a small window for what you actually want to grow.


#### Two of Cups

**Upright**

The Two of Cups highlights a choice or partnership in feelings, bonds, and what the heart is trying to tell you. Two paths, two people, or two feelings may be competing for your loyalty, and the tension is not a mistake—it is information. This card asks you to pause before committing and notice which option aligns with your values, not only your comfort. A good decision here is usually quieter than drama: mutual respect, clear terms, and willingness to meet in the middle.

**Reversed**

The Two of Cups reversed often shows indecision or uneven give-and-take in feelings, bonds, and what the heart is trying to tell you. You may be avoiding a choice because both options cost something, or staying in a dynamic that looks balanced but feels one-sided. Name what you are postponing. If a relationship or agreement cannot hold honest conversation, that is part of the reading too. Restore equilibrium with one boundary or one truthful question.


#### Three of Cups

**Upright**

The Three of Cups brings early growth in feelings, bonds, and what the heart is trying to tell you. Alliances, feedback, and small wins begin to compound when you let others contribute instead of carrying everything alone. Celebrate progress without assuming the work is finished—this is the expansion phase, not the harvest. Practical support matters now: collaborate, share credit, and keep doing the thing that is working, such as a vulnerable conversation, healing a rift, or honoring what you feel.

**Reversed**

The Three of Cups reversed can mean scattered effort or misaligned teamwork in feelings, bonds, and what the heart is trying to tell you. Plans may look busy but lack cohesion; enthusiasm may outpace structure. Check whether everyone is aiming at the same outcome, including you. Trim one distraction, clarify roles, or step back from a group that drains more than it builds. Growth returns when the foundation is honest.


#### Four of Cups

**Upright**

The Four of Cups asks you to stabilize feelings, bonds, and what the heart is trying to tell you. After motion or uncertainty, this card values rest, routine, and what already holds. That can look like saving resources, honoring commitments, or creating a sanctuary where you can think clearly. Stability is not stagnation unless you use it to hide. Use this pause to strengthen what matters so the next chapter has something solid to stand on.

**Reversed**

The Four of Cups reversed often feels like restlessness beneath a still surface in feelings, bonds, and what the heart is trying to tell you. You may be clinging to safety that has become confinement, or refusing change because the known feels easier. Ask what you are protecting—and at what cost. A small disruption now (a conversation, a schedule change, a risk you have postponed) may prevent a larger rupture later.


#### Five of Cups

**Upright**

The Five of Cups names conflict or loss in feelings, bonds, and what the heart is trying to tell you that still teaches. Something may not go your way; egos may clash; resources may feel scarce. The card does not glorify suffering—it asks what this friction reveals about your needs and limits. Stay dignified without pretending it does not hurt. Adapt where you must, and keep your integrity in the argument.

**Reversed**

The Five of Cups reversed points toward recovery after strain in feelings, bonds, and what the heart is trying to tell you. Old wounds may be ready to mend, or you may be tired of fighting battles that no longer serve you. Forgiveness here does not mean forgetting—it means releasing the grip of resentment so you can move. Choose repair where it is safe; walk away where it is not.


#### Six of Cups

**Upright**

The Six of Cups favors harmony and forward movement in feelings, bonds, and what the heart is trying to tell you. Help may arrive, memories may soothe, or fairness may be restored after a hard stretch. Receive goodwill without owing your future to the past. This is a good time to share credit, return a kindness, or let progress be gentle—like a vulnerable conversation, healing a rift, or honoring what you feel. Gratitude amplifies what is working.

**Reversed**

The Six of Cups reversed warns against living in yesterday in feelings, bonds, and what the heart is trying to tell you. Nostalgia, old favors, or “how it used to be” may be slowing necessary change. Appreciate the past without using it as an excuse to avoid the present. If progress feels uneven, check whether you are comparing today to an ideal that never fully existed.


#### Seven of Cups

**Upright**

The Seven of Cups is the strategist’s card in feelings, bonds, and what the heart is trying to tell you. Not everything deserves your energy; not every offer is sincere. Stand your ground while assessing the field—count what you have, name what you want, and protect your position without paranoia. Conviction backed by patience wins here more than dramatic moves.

**Reversed**

The Seven of Cups reversed can show self-doubt or blurred boundaries in feelings, bonds, and what the heart is trying to tell you. You may be second-guessing a path you already know is right, or letting others define the terms. Revisit your values and one non-negotiable. Clarity does not require aggression—just honesty about what you will and will not accept.


#### Eight of Cups

**Upright**

The Eight of Cups signals focused momentum in feelings, bonds, and what the heart is trying to tell you. Skills sharpen when you apply them consistently; messages and opportunities move faster when you stop multitasking the important thing. Commit to craft, follow through on promises, and let speed serve precision—not panic. Think a vulnerable conversation, healing a rift, or honoring what you feel: steady effort beats sporadic bursts.

**Reversed**

The Eight of Cups reversed often means stalled motion or unsustainable pace in feelings, bonds, and what the heart is trying to tell you. You may be trapped by obligation, perfectionism, or emotional overwhelm, avoidance, or mistaking fantasy for connection. Slow down enough to see the bottleneck. Sometimes the wise move is to finish one task completely, ask for help, or admit a method is not working and adjust.


#### Nine of Cups

**Upright**

The Nine of Cups reflects hard-won resilience in feelings, bonds, and what the heart is trying to tell you. You have endured more than you give yourself credit for, and wisdom is available if you pause to claim it. This is not the finish line, but it is a vantage point—use it to decide what still needs your strength and what you can release. Self-respect is appropriate here.

**Reversed**

The Nine of Cups reversed can feel like exhaustion or private worry in feelings, bonds, and what the heart is trying to tell you. The load may be real, but isolation can magnify it. Reach for one trusted person, one professional resource, or one boundary that protects your rest. Strength returns when you stop treating burnout as a personality flaw.


#### Ten of Cups

**Upright**

The Ten of Cups brings culmination in feelings, bonds, and what the heart is trying to tell you—for better or heavier than expected. A cycle completes: family, work, or emotional patterns reach a visible peak. Receive the result honestly. If it is abundant, share and steward it; if it is overwhelming, prioritize what is truly yours to carry and delegate or release the rest.

**Reversed**

The Ten of Cups reversed suggests an ending resisted or a burden shared unevenly in feelings, bonds, and what the heart is trying to tell you. The situation may be unsustainable even if it looks successful on paper. Name what must change before collapse forces it. A partial ending now—saying no, restructuring, asking for help—can prevent a harsher one later.


#### Page of Cups

**Upright**

The Page of Cups arrives as a student and messenger in feelings, bonds, and what the heart is trying to tell you. Curiosity, news, or a younger energy may enter the picture—perhaps in you, perhaps in someone else. Stay teachable without giving away your authority. Explore ideas, take a class, ask questions. A small experiment like a vulnerable conversation, healing a rift, or honoring what you feel can open a door the “serious” plan would miss.

**Reversed**

The Page of Cups reversed can signal mixed messages or immaturity in feelings, bonds, and what the heart is trying to tell you. Gossip, flaky plans, or fear of looking foolish may cloud judgment. Verify before you commit, and notice where you are performing confidence instead of building skill. Ground learning in one concrete action rather than endless research.


#### Knight of Cups

**Upright**

The Knight of Cups charges into feelings, bonds, and what the heart is trying to tell you with mission energy. Pursuit is active—romance, career, truth, or change does not wait politely. Channel the drive with direction: know what you are riding toward and what you will not trample to get there. Bold moves work when paired with accountability, such as a vulnerable conversation, healing a rift, or honoring what you feel.

**Reversed**

The Knight of Cups reversed warns of reckless haste or stalled pursuit in feelings, bonds, and what the heart is trying to tell you. You may be all accelerator and no steering, or frozen after a false start. Slow the charge, repair what was bruised in the rush, or break the quest into one next step. Passion without emotional overwhelm, avoidance, or mistaking fantasy for connection becomes sustainable again.


#### Queen of Cups

**Upright**

The Queen of Cups embodies mature mastery in feelings, bonds, and what the heart is trying to tell you. She reads the room, tends what matters, and leads without needing to dominate. This card invites you to trust your inner authority—nurture, discern, and set tone by example. Care for yourself as seriously as you care for the work or people you love.

**Reversed**

The Queen of Cups reversed may show depleted caregiving or mood-driven choices in feelings, bonds, and what the heart is trying to tell you. You might be overgiving, withholding, or using emotion to control outcomes. Restore balance by meeting your own needs first, then offering from overflow. Boundaries are part of wisdom, not a failure of love.


#### King of Cups

**Upright**

The King of Cups holds executive responsibility in feelings, bonds, and what the heart is trying to tell you. Decisions now affect more than mood—they shape structure, reputation, and long-term stability. Lead with fairness and competence; delegate what is not yours to micromanage. This is a time to act like the adult in the room, for example by a vulnerable conversation, healing a rift, or honoring what you feel.

**Reversed**

The King of Cups reversed can show rigid control or weak leadership in feelings, bonds, and what the heart is trying to tell you. Authority may be misused—through domination, avoidance, or rules that serve ego more than truth. Examine where power has become fear in disguise. Restore integrity with one transparent decision and willingness to listen.


### Swords


#### Ace of Swords

**Upright**

The Ace of Swords opens a real beginning in thoughts, truth, and the choices you make with a clear mind. Something new is asking for your attention—not as a fantasy, but as a viable seed. You may feel it as excitement, restlessness, or a quiet knowing that the old chapter is too small. This card does not demand a grand leap; it asks for one honest step, such as naming the hard fact, setting a boundary, or changing a story you keep retelling. If you have been waiting for permission, consider that the invitation is already here.

**Reversed**

The Ace of Swords reversed suggests the beginning is present but blocked. The spark has not vanished—you may be doubting it, delaying it, or pouring energy elsewhere until the moment passes. Look for anxiety, harsh self-talk, or conflict that cuts without healing as the likely culprit. Rather than forcing a false start, clear one obstacle: finish the loose end, name the fear, or protect a small window for what you actually want to grow.


#### Two of Swords

**Upright**

The Two of Swords highlights a choice or partnership in thoughts, truth, and the choices you make with a clear mind. Two paths, two people, or two feelings may be competing for your loyalty, and the tension is not a mistake—it is information. This card asks you to pause before committing and notice which option aligns with your values, not only your comfort. A good decision here is usually quieter than drama: mutual respect, clear terms, and willingness to meet in the middle.

**Reversed**

The Two of Swords reversed often shows indecision or uneven give-and-take in thoughts, truth, and the choices you make with a clear mind. You may be avoiding a choice because both options cost something, or staying in a dynamic that looks balanced but feels one-sided. Name what you are postponing. If a relationship or agreement cannot hold honest conversation, that is part of the reading too. Restore equilibrium with one boundary or one truthful question.


#### Three of Swords

**Upright**

The Three of Swords brings early growth in thoughts, truth, and the choices you make with a clear mind. Alliances, feedback, and small wins begin to compound when you let others contribute instead of carrying everything alone. Celebrate progress without assuming the work is finished—this is the expansion phase, not the harvest. Practical support matters now: collaborate, share credit, and keep doing the thing that is working, such as naming the hard fact, setting a boundary, or changing a story you keep retelling.

**Reversed**

The Three of Swords reversed can mean scattered effort or misaligned teamwork in thoughts, truth, and the choices you make with a clear mind. Plans may look busy but lack cohesion; enthusiasm may outpace structure. Check whether everyone is aiming at the same outcome, including you. Trim one distraction, clarify roles, or step back from a group that drains more than it builds. Growth returns when the foundation is honest.


#### Four of Swords

**Upright**

The Four of Swords asks you to stabilize thoughts, truth, and the choices you make with a clear mind. After motion or uncertainty, this card values rest, routine, and what already holds. That can look like saving resources, honoring commitments, or creating a sanctuary where you can think clearly. Stability is not stagnation unless you use it to hide. Use this pause to strengthen what matters so the next chapter has something solid to stand on.

**Reversed**

The Four of Swords reversed often feels like restlessness beneath a still surface in thoughts, truth, and the choices you make with a clear mind. You may be clinging to safety that has become confinement, or refusing change because the known feels easier. Ask what you are protecting—and at what cost. A small disruption now (a conversation, a schedule change, a risk you have postponed) may prevent a larger rupture later.


#### Five of Swords

**Upright**

The Five of Swords names conflict or loss in thoughts, truth, and the choices you make with a clear mind that still teaches. Something may not go your way; egos may clash; resources may feel scarce. The card does not glorify suffering—it asks what this friction reveals about your needs and limits. Stay dignified without pretending it does not hurt. Adapt where you must, and keep your integrity in the argument.

**Reversed**

The Five of Swords reversed points toward recovery after strain in thoughts, truth, and the choices you make with a clear mind. Old wounds may be ready to mend, or you may be tired of fighting battles that no longer serve you. Forgiveness here does not mean forgetting—it means releasing the grip of resentment so you can move. Choose repair where it is safe; walk away where it is not.


#### Six of Swords

**Upright**

The Six of Swords favors harmony and forward movement in thoughts, truth, and the choices you make with a clear mind. Help may arrive, memories may soothe, or fairness may be restored after a hard stretch. Receive goodwill without owing your future to the past. This is a good time to share credit, return a kindness, or let progress be gentle—like naming the hard fact, setting a boundary, or changing a story you keep retelling. Gratitude amplifies what is working.

**Reversed**

The Six of Swords reversed warns against living in yesterday in thoughts, truth, and the choices you make with a clear mind. Nostalgia, old favors, or “how it used to be” may be slowing necessary change. Appreciate the past without using it as an excuse to avoid the present. If progress feels uneven, check whether you are comparing today to an ideal that never fully existed.


#### Seven of Swords

**Upright**

The Seven of Swords is the strategist’s card in thoughts, truth, and the choices you make with a clear mind. Not everything deserves your energy; not every offer is sincere. Stand your ground while assessing the field—count what you have, name what you want, and protect your position without paranoia. Conviction backed by patience wins here more than dramatic moves.

**Reversed**

The Seven of Swords reversed can show self-doubt or blurred boundaries in thoughts, truth, and the choices you make with a clear mind. You may be second-guessing a path you already know is right, or letting others define the terms. Revisit your values and one non-negotiable. Clarity does not require aggression—just honesty about what you will and will not accept.


#### Eight of Swords

**Upright**

The Eight of Swords signals focused momentum in thoughts, truth, and the choices you make with a clear mind. Skills sharpen when you apply them consistently; messages and opportunities move faster when you stop multitasking the important thing. Commit to craft, follow through on promises, and let speed serve precision—not panic. Think naming the hard fact, setting a boundary, or changing a story you keep retelling: steady effort beats sporadic bursts.

**Reversed**

The Eight of Swords reversed often means stalled motion or unsustainable pace in thoughts, truth, and the choices you make with a clear mind. You may be trapped by obligation, perfectionism, or anxiety, harsh self-talk, or conflict that cuts without healing. Slow down enough to see the bottleneck. Sometimes the wise move is to finish one task completely, ask for help, or admit a method is not working and adjust.


#### Nine of Swords

**Upright**

The Nine of Swords reflects hard-won resilience in thoughts, truth, and the choices you make with a clear mind. You have endured more than you give yourself credit for, and wisdom is available if you pause to claim it. This is not the finish line, but it is a vantage point—use it to decide what still needs your strength and what you can release. Self-respect is appropriate here.

**Reversed**

The Nine of Swords reversed can feel like exhaustion or private worry in thoughts, truth, and the choices you make with a clear mind. The load may be real, but isolation can magnify it. Reach for one trusted person, one professional resource, or one boundary that protects your rest. Strength returns when you stop treating burnout as a personality flaw.


#### Ten of Swords

**Upright**

The Ten of Swords brings culmination in thoughts, truth, and the choices you make with a clear mind—for better or heavier than expected. A cycle completes: family, work, or emotional patterns reach a visible peak. Receive the result honestly. If it is abundant, share and steward it; if it is overwhelming, prioritize what is truly yours to carry and delegate or release the rest.

**Reversed**

The Ten of Swords reversed suggests an ending resisted or a burden shared unevenly in thoughts, truth, and the choices you make with a clear mind. The situation may be unsustainable even if it looks successful on paper. Name what must change before collapse forces it. A partial ending now—saying no, restructuring, asking for help—can prevent a harsher one later.


#### Page of Swords

**Upright**

The Page of Swords arrives as a student and messenger in thoughts, truth, and the choices you make with a clear mind. Curiosity, news, or a younger energy may enter the picture—perhaps in you, perhaps in someone else. Stay teachable without giving away your authority. Explore ideas, take a class, ask questions. A small experiment like naming the hard fact, setting a boundary, or changing a story you keep retelling can open a door the “serious” plan would miss.

**Reversed**

The Page of Swords reversed can signal mixed messages or immaturity in thoughts, truth, and the choices you make with a clear mind. Gossip, flaky plans, or fear of looking foolish may cloud judgment. Verify before you commit, and notice where you are performing confidence instead of building skill. Ground learning in one concrete action rather than endless research.


#### Knight of Swords

**Upright**

The Knight of Swords charges into thoughts, truth, and the choices you make with a clear mind with mission energy. Pursuit is active—romance, career, truth, or change does not wait politely. Channel the drive with direction: know what you are riding toward and what you will not trample to get there. Bold moves work when paired with accountability, such as naming the hard fact, setting a boundary, or changing a story you keep retelling.

**Reversed**

The Knight of Swords reversed warns of reckless haste or stalled pursuit in thoughts, truth, and the choices you make with a clear mind. You may be all accelerator and no steering, or frozen after a false start. Slow the charge, repair what was bruised in the rush, or break the quest into one next step. Passion without anxiety, harsh self-talk, or conflict that cuts without healing becomes sustainable again.


#### Queen of Swords

**Upright**

The Queen of Swords embodies mature mastery in thoughts, truth, and the choices you make with a clear mind. She reads the room, tends what matters, and leads without needing to dominate. This card invites you to trust your inner authority—nurture, discern, and set tone by example. Care for yourself as seriously as you care for the work or people you love.

**Reversed**

The Queen of Swords reversed may show depleted caregiving or mood-driven choices in thoughts, truth, and the choices you make with a clear mind. You might be overgiving, withholding, or using emotion to control outcomes. Restore balance by meeting your own needs first, then offering from overflow. Boundaries are part of wisdom, not a failure of love.


#### King of Swords

**Upright**

The King of Swords holds executive responsibility in thoughts, truth, and the choices you make with a clear mind. Decisions now affect more than mood—they shape structure, reputation, and long-term stability. Lead with fairness and competence; delegate what is not yours to micromanage. This is a time to act like the adult in the room, for example by naming the hard fact, setting a boundary, or changing a story you keep retelling.

**Reversed**

The King of Swords reversed can show rigid control or weak leadership in thoughts, truth, and the choices you make with a clear mind. Authority may be misused—through domination, avoidance, or rules that serve ego more than truth. Examine where power has become fear in disguise. Restore integrity with one transparent decision and willingness to listen.


### Pentacles


#### Ace of Pentacles

**Upright**

The Ace of Pentacles opens a real beginning in work, body, money, and the practical life you are building. Something new is asking for your attention—not as a fantasy, but as a viable seed. You may feel it as excitement, restlessness, or a quiet knowing that the old chapter is too small. This card does not demand a grand leap; it asks for one honest step, such as a budget, a health habit, a job decision, or investing in something that lasts. If you have been waiting for permission, consider that the invitation is already here.

**Reversed**

The Ace of Pentacles reversed suggests the beginning is present but blocked. The spark has not vanished—you may be doubting it, delaying it, or pouring energy elsewhere until the moment passes. Look for scarcity fear, overwork, or neglecting the body for the spreadsheet as the likely culprit. Rather than forcing a false start, clear one obstacle: finish the loose end, name the fear, or protect a small window for what you actually want to grow.


#### Two of Pentacles

**Upright**

The Two of Pentacles highlights a choice or partnership in work, body, money, and the practical life you are building. Two paths, two people, or two feelings may be competing for your loyalty, and the tension is not a mistake—it is information. This card asks you to pause before committing and notice which option aligns with your values, not only your comfort. A good decision here is usually quieter than drama: mutual respect, clear terms, and willingness to meet in the middle.

**Reversed**

The Two of Pentacles reversed often shows indecision or uneven give-and-take in work, body, money, and the practical life you are building. You may be avoiding a choice because both options cost something, or staying in a dynamic that looks balanced but feels one-sided. Name what you are postponing. If a relationship or agreement cannot hold honest conversation, that is part of the reading too. Restore equilibrium with one boundary or one truthful question.


#### Three of Pentacles

**Upright**

The Three of Pentacles brings early growth in work, body, money, and the practical life you are building. Alliances, feedback, and small wins begin to compound when you let others contribute instead of carrying everything alone. Celebrate progress without assuming the work is finished—this is the expansion phase, not the harvest. Practical support matters now: collaborate, share credit, and keep doing the thing that is working, such as a budget, a health habit, a job decision, or investing in something that lasts.

**Reversed**

The Three of Pentacles reversed can mean scattered effort or misaligned teamwork in work, body, money, and the practical life you are building. Plans may look busy but lack cohesion; enthusiasm may outpace structure. Check whether everyone is aiming at the same outcome, including you. Trim one distraction, clarify roles, or step back from a group that drains more than it builds. Growth returns when the foundation is honest.


#### Four of Pentacles

**Upright**

The Four of Pentacles asks you to stabilize work, body, money, and the practical life you are building. After motion or uncertainty, this card values rest, routine, and what already holds. That can look like saving resources, honoring commitments, or creating a sanctuary where you can think clearly. Stability is not stagnation unless you use it to hide. Use this pause to strengthen what matters so the next chapter has something solid to stand on.

**Reversed**

The Four of Pentacles reversed often feels like restlessness beneath a still surface in work, body, money, and the practical life you are building. You may be clinging to safety that has become confinement, or refusing change because the known feels easier. Ask what you are protecting—and at what cost. A small disruption now (a conversation, a schedule change, a risk you have postponed) may prevent a larger rupture later.


#### Five of Pentacles

**Upright**

The Five of Pentacles names conflict or loss in work, body, money, and the practical life you are building that still teaches. Something may not go your way; egos may clash; resources may feel scarce. The card does not glorify suffering—it asks what this friction reveals about your needs and limits. Stay dignified without pretending it does not hurt. Adapt where you must, and keep your integrity in the argument.

**Reversed**

The Five of Pentacles reversed points toward recovery after strain in work, body, money, and the practical life you are building. Old wounds may be ready to mend, or you may be tired of fighting battles that no longer serve you. Forgiveness here does not mean forgetting—it means releasing the grip of resentment so you can move. Choose repair where it is safe; walk away where it is not.


#### Six of Pentacles

**Upright**

The Six of Pentacles favors harmony and forward movement in work, body, money, and the practical life you are building. Help may arrive, memories may soothe, or fairness may be restored after a hard stretch. Receive goodwill without owing your future to the past. This is a good time to share credit, return a kindness, or let progress be gentle—like a budget, a health habit, a job decision, or investing in something that lasts. Gratitude amplifies what is working.

**Reversed**

The Six of Pentacles reversed warns against living in yesterday in work, body, money, and the practical life you are building. Nostalgia, old favors, or “how it used to be” may be slowing necessary change. Appreciate the past without using it as an excuse to avoid the present. If progress feels uneven, check whether you are comparing today to an ideal that never fully existed.


#### Seven of Pentacles

**Upright**

The Seven of Pentacles is the strategist’s card in work, body, money, and the practical life you are building. Not everything deserves your energy; not every offer is sincere. Stand your ground while assessing the field—count what you have, name what you want, and protect your position without paranoia. Conviction backed by patience wins here more than dramatic moves.

**Reversed**

The Seven of Pentacles reversed can show self-doubt or blurred boundaries in work, body, money, and the practical life you are building. You may be second-guessing a path you already know is right, or letting others define the terms. Revisit your values and one non-negotiable. Clarity does not require aggression—just honesty about what you will and will not accept.


#### Eight of Pentacles

**Upright**

The Eight of Pentacles signals focused momentum in work, body, money, and the practical life you are building. Skills sharpen when you apply them consistently; messages and opportunities move faster when you stop multitasking the important thing. Commit to craft, follow through on promises, and let speed serve precision—not panic. Think a budget, a health habit, a job decision, or investing in something that lasts: steady effort beats sporadic bursts.

**Reversed**

The Eight of Pentacles reversed often means stalled motion or unsustainable pace in work, body, money, and the practical life you are building. You may be trapped by obligation, perfectionism, or scarcity fear, overwork, or neglecting the body for the spreadsheet. Slow down enough to see the bottleneck. Sometimes the wise move is to finish one task completely, ask for help, or admit a method is not working and adjust.


#### Nine of Pentacles

**Upright**

The Nine of Pentacles reflects hard-won resilience in work, body, money, and the practical life you are building. You have endured more than you give yourself credit for, and wisdom is available if you pause to claim it. This is not the finish line, but it is a vantage point—use it to decide what still needs your strength and what you can release. Self-respect is appropriate here.

**Reversed**

The Nine of Pentacles reversed can feel like exhaustion or private worry in work, body, money, and the practical life you are building. The load may be real, but isolation can magnify it. Reach for one trusted person, one professional resource, or one boundary that protects your rest. Strength returns when you stop treating burnout as a personality flaw.


#### Ten of Pentacles

**Upright**

The Ten of Pentacles brings culmination in work, body, money, and the practical life you are building—for better or heavier than expected. A cycle completes: family, work, or emotional patterns reach a visible peak. Receive the result honestly. If it is abundant, share and steward it; if it is overwhelming, prioritize what is truly yours to carry and delegate or release the rest.

**Reversed**

The Ten of Pentacles reversed suggests an ending resisted or a burden shared unevenly in work, body, money, and the practical life you are building. The situation may be unsustainable even if it looks successful on paper. Name what must change before collapse forces it. A partial ending now—saying no, restructuring, asking for help—can prevent a harsher one later.


#### Page of Pentacles

**Upright**

The Page of Pentacles arrives as a student and messenger in work, body, money, and the practical life you are building. Curiosity, news, or a younger energy may enter the picture—perhaps in you, perhaps in someone else. Stay teachable without giving away your authority. Explore ideas, take a class, ask questions. A small experiment like a budget, a health habit, a job decision, or investing in something that lasts can open a door the “serious” plan would miss.

**Reversed**

The Page of Pentacles reversed can signal mixed messages or immaturity in work, body, money, and the practical life you are building. Gossip, flaky plans, or fear of looking foolish may cloud judgment. Verify before you commit, and notice where you are performing confidence instead of building skill. Ground learning in one concrete action rather than endless research.


#### Knight of Pentacles

**Upright**

The Knight of Pentacles charges into work, body, money, and the practical life you are building with mission energy. Pursuit is active—romance, career, truth, or change does not wait politely. Channel the drive with direction: know what you are riding toward and what you will not trample to get there. Bold moves work when paired with accountability, such as a budget, a health habit, a job decision, or investing in something that lasts.

**Reversed**

The Knight of Pentacles reversed warns of reckless haste or stalled pursuit in work, body, money, and the practical life you are building. You may be all accelerator and no steering, or frozen after a false start. Slow the charge, repair what was bruised in the rush, or break the quest into one next step. Passion without scarcity fear, overwork, or neglecting the body for the spreadsheet becomes sustainable again.


#### Queen of Pentacles

**Upright**

The Queen of Pentacles embodies mature mastery in work, body, money, and the practical life you are building. She reads the room, tends what matters, and leads without needing to dominate. This card invites you to trust your inner authority—nurture, discern, and set tone by example. Care for yourself as seriously as you care for the work or people you love.

**Reversed**

The Queen of Pentacles reversed may show depleted caregiving or mood-driven choices in work, body, money, and the practical life you are building. You might be overgiving, withholding, or using emotion to control outcomes. Restore balance by meeting your own needs first, then offering from overflow. Boundaries are part of wisdom, not a failure of love.


#### King of Pentacles

**Upright**

The King of Pentacles holds executive responsibility in work, body, money, and the practical life you are building. Decisions now affect more than mood—they shape structure, reputation, and long-term stability. Lead with fairness and competence; delegate what is not yours to micromanage. This is a time to act like the adult in the room, for example by a budget, a health habit, a job decision, or investing in something that lasts.

**Reversed**

The King of Pentacles reversed can show rigid control or weak leadership in work, body, money, and the practical life you are building. Authority may be misused—through domination, avoidance, or rules that serve ego more than truth. Examine where power has become fear in disguise. Restore integrity with one transparent decision and willingness to listen.


## Position paragraphs — how the spread seat shapes the card

Each position paragraph is built from a fixed frame plus the card name, upright/reversed orientation, and suit realm (or major-arcana framing). Below: every position × both orientations for **Death** and **Ace of Cups** as examples of the full text the app shows.


### Past

**Death upright**

In the Past position, the spread shows what has already shaped the situation—habits, choices, and chapters that still echo today. With Death upright here, read that history as the ground you are standing on: the card’s upright themes explain what was planted then and which roots still feed the present—especially around a turning point on your larger life path. Looking backward through this lens, ask what you learned then that still helps—and what you are ready to outgrow so the past stops dictating your next move.

**Death reversed**

In the Past position, the spread shows what has already shaped the situation—habits, choices, and chapters that still echo today. With Death reversed here, suggest something from that chapter was left unfinished or misunderstood; the reversed themes show how an old pattern may still steer you from behind the scenes—especially around a turning point on your larger life path. Looking backward through this lens, ask what you learned then that still helps—and what you are ready to outgrow so the past stops dictating your next move.

**Ace of Cups upright**

In the Past position, the spread shows what has already shaped the situation—habits, choices, and chapters that still echo today. With Ace of Cups upright here, read that history as the ground you are standing on: the card’s upright themes explain what was planted then and which roots still feed the present—especially around feeling, relationship, and intuition. Looking backward through this lens, ask what you learned then that still helps—and what you are ready to outgrow so the past stops dictating your next move.

**Ace of Cups reversed**

In the Past position, the spread shows what has already shaped the situation—habits, choices, and chapters that still echo today. With Ace of Cups reversed here, suggest something from that chapter was left unfinished or misunderstood; the reversed themes show how an old pattern may still steer you from behind the scenes—especially around feeling, relationship, and intuition. Looking backward through this lens, ask what you learned then that still helps—and what you are ready to outgrow so the past stops dictating your next move.


### Present

**Death upright**

In the Present position, the spread names the live center of your question—the energy around you right now, not the story you wish were true. With Death upright here, place the card’s upright message in the middle of the room: this is what is actively available, pressing, or true in this moment—especially around a turning point on your larger life path. Because this position is about immediacy, treat the card as a mirror for what needs attention this week—a conversation, a boundary, or a small step you keep postponing.

**Death reversed**

In the Present position, the spread names the live center of your question—the energy around you right now, not the story you wish were true. With Death reversed here, show the same themes tangled or blocked; the reversed message is what you are wrestling with today, often just beneath the surface—especially around a turning point on your larger life path. Because this position is about immediacy, treat the card as a mirror for what needs attention this week—a conversation, a boundary, or a small step you keep postponing.

**Ace of Cups upright**

In the Present position, the spread names the live center of your question—the energy around you right now, not the story you wish were true. With Ace of Cups upright here, place the card’s upright message in the middle of the room: this is what is actively available, pressing, or true in this moment—especially around feeling, relationship, and intuition. Because this position is about immediacy, treat the card as a mirror for what needs attention this week—a conversation, a boundary, or a small step you keep postponing.

**Ace of Cups reversed**

In the Present position, the spread names the live center of your question—the energy around you right now, not the story you wish were true. With Ace of Cups reversed here, show the same themes tangled or blocked; the reversed message is what you are wrestling with today, often just beneath the surface—especially around feeling, relationship, and intuition. Because this position is about immediacy, treat the card as a mirror for what needs attention this week—a conversation, a boundary, or a small step you keep postponing.


### Future

**Death upright**

In the Future position, the spread points toward where momentum is heading if nothing fundamental shifts. With Death upright here, carry the upright themes forward as a likely trajectory—preparation now decides whether that arrival feels like reward or reckoning—especially around a turning point on your larger life path. The future position does not remove your agency; it shows what you are growing toward. Adjust one habit or choice now and this card’s story changes with it.

**Death reversed**

In the Future position, the spread points toward where momentum is heading if nothing fundamental shifts. With Death reversed here, warn that the reversed themes may become tomorrow’s complication unless you address them in the present—especially around a turning point on your larger life path. The future position does not remove your agency; it shows what you are growing toward. Adjust one habit or choice now and this card’s story changes with it.

**Ace of Cups upright**

In the Future position, the spread points toward where momentum is heading if nothing fundamental shifts. With Ace of Cups upright here, carry the upright themes forward as a likely trajectory—preparation now decides whether that arrival feels like reward or reckoning—especially around feeling, relationship, and intuition. The future position does not remove your agency; it shows what you are growing toward. Adjust one habit or choice now and this card’s story changes with it.

**Ace of Cups reversed**

In the Future position, the spread points toward where momentum is heading if nothing fundamental shifts. With Ace of Cups reversed here, warn that the reversed themes may become tomorrow’s complication unless you address them in the present—especially around feeling, relationship, and intuition. The future position does not remove your agency; it shows what you are growing toward. Adjust one habit or choice now and this card’s story changes with it.


### Challenge

**Death upright**

In the Challenge position, the spread names the friction you are meant to work with—the lesson inside the obstacle, not an enemy to defeat. With Death upright here, frame the upright themes as the exact kind of snag that will teach you if you engage it honestly rather than bypassing it—especially around a turning point on your larger life path. Challenge turns a general card meaning into a specific ask: what are you being invited to face, and what would “working with” this look like in practice.

**Death reversed**

In the Challenge position, the spread names the friction you are meant to work with—the lesson inside the obstacle, not an enemy to defeat. With Death reversed here, suggest the real challenge may be internal—avoidance, misread signals, or fighting the wrong battle—while the reversed themes show where energy leaks—especially around a turning point on your larger life path. Challenge turns a general card meaning into a specific ask: what are you being invited to face, and what would “working with” this look like in practice.

**Ace of Cups upright**

In the Challenge position, the spread names the friction you are meant to work with—the lesson inside the obstacle, not an enemy to defeat. With Ace of Cups upright here, frame the upright themes as the exact kind of snag that will teach you if you engage it honestly rather than bypassing it—especially around feeling, relationship, and intuition. Challenge turns a general card meaning into a specific ask: what are you being invited to face, and what would “working with” this look like in practice.

**Ace of Cups reversed**

In the Challenge position, the spread names the friction you are meant to work with—the lesson inside the obstacle, not an enemy to defeat. With Ace of Cups reversed here, suggest the real challenge may be internal—avoidance, misread signals, or fighting the wrong battle—while the reversed themes show where energy leaks—especially around feeling, relationship, and intuition. Challenge turns a general card meaning into a specific ask: what are you being invited to face, and what would “working with” this look like in practice.


### Likely Outcome

**Death upright**

In the Likely Outcome position, the spread describes where the arc may settle if you integrate what the spread has shown. With Death upright here, suggest the upright themes as the stance you grow into—closure as a way of living, not a single event—especially around a turning point on your larger life path. Outcome is not fate written in stone. It is the card and position together saying: if you act on what you now understand, this is the tone you are likely to land in.

**Death reversed**

In the Likely Outcome position, the spread describes where the arc may settle if you integrate what the spread has shown. With Death reversed here, imply resolution may stay partial until the reversed lesson is addressed; the ending is still being written—especially around a turning point on your larger life path. Outcome is not fate written in stone. It is the card and position together saying: if you act on what you now understand, this is the tone you are likely to land in.

**Ace of Cups upright**

In the Likely Outcome position, the spread describes where the arc may settle if you integrate what the spread has shown. With Ace of Cups upright here, suggest the upright themes as the stance you grow into—closure as a way of living, not a single event—especially around feeling, relationship, and intuition. Outcome is not fate written in stone. It is the card and position together saying: if you act on what you now understand, this is the tone you are likely to land in.

**Ace of Cups reversed**

In the Likely Outcome position, the spread describes where the arc may settle if you integrate what the spread has shown. With Ace of Cups reversed here, imply resolution may stay partial until the reversed lesson is addressed; the ending is still being written—especially around feeling, relationship, and intuition. Outcome is not fate written in stone. It is the card and position together saying: if you act on what you now understand, this is the tone you are likely to land in.


---

## Appendix — How a single card appears in the grimoire

For a drawn card, the panel shows:

1. Card name  
2. `For this reading, read the 'upright'|'reversed' section.`  
3. Full **Upright** paragraph (always shown)  
4. Full **Reversed** paragraph (always shown)  
5. Position paragraph for the seat that card occupies and the orientation that was drawn  
6. **Next** to move to the next card in the spread  

---

*Generated from `main` at merge of PR #6 / release fae-tarot-mobile-1.0.13.*
