/* Keep the Fire Sacred, Joey's edition: the 90-day plan.
   Three phases of 30 practiced days, each with three 10-day steps.
   A set item is { p: practice id from practices.js, min: minutes, o: optional overrides }.
   An item with pending: true is shown in the Path as "Chris to confirm" and left out of the set. */
window.PLAN = {
  startDate: '2026-12-09',
  phases: [
    { n: 1, name: 'Ground and Lift', days: '1 to 30',
      theme: 'Start the orbit in small pieces, release-first floor work, first gentle arousal sessions (peak 5).',
      question: 'Can I move energy from the base to the head, and can my floor let go?' },
    { n: 2, name: 'Circulate', days: '31 to 60',
      theme: 'Full orbit as one loop, arousal ladder 6 to 7, redraw to the sacrum.',
      question: 'Can I carry the charge up and down on purpose?' },
    { n: 3, name: 'Control and Direct', days: '61 to 90',
      theme: 'Arousal at 7 to 8, redraw to the crown, send it to work, partner pause.',
      question: 'Can I stay in control near the edge and use the energy?' }
  ],

  steps: [
    { id: '1.1', days: '1 to 10',
      am: [{ p: 'smile', min: 3 }, { p: 'belly', min: 3 }, { p: 'pelvic', min: 3 }, { p: 'orbitLower', min: 3 }, { p: 'collect', min: 2 }, { p: 'work', min: 2 }],
      pm: [{ p: 'bellyLying', min: 4 }, { p: 'reverse', min: 3 }, { p: 'collect', min: 2 }, { p: 'nameFire', min: 1 }],
      extras: [] },

    { id: '1.2', days: '11 to 20', new: 'The orbit grows up the back to the crown, point by point.',
      am: [{ p: 'smile', min: 2 }, { p: 'belly', min: 2 }, { p: 'pelvic', min: 3, o: { hold: 7 } }, { p: 'orbitBack', min: 5 }, { p: 'collect', min: 2 }, { p: 'work', min: 2 }],
      pm: [{ p: 'bellyLying', min: 4 }, { p: 'reverse', min: 3, o: { hold: 7 } }, { p: 'collect', min: 2 }, { p: 'nameFire', min: 1 }],
      extras: [{ title: 'Ladder rung 1 · peak 5', when: 'Once a week, never on a minimum day', text: 'Breath, release, and one slow orbit at the pause once the number has fallen to 3 or 4. No lift yet.', stop: 'The target is never 9 or 10. At 9, stop everything, hands off, stand up and walk it off.', v: 2 }] },

    { id: '1.3', days: '21 to 30', new: 'The orbit joins into one loop. The Inner Smile adds the middle and back lines. The cool draw joins the evening.',
      am: [{ p: 'smile', min: 3, o: { lines: ['front', 'middle', 'back'] }, full: true }, { p: 'belly', min: 2 }, { p: 'pelvic', min: 3, o: { hold: 10, rel: 10 } }, { p: 'orbitPoints', min: 4 }, { p: 'collect', min: 2 }, { p: 'work', min: 2 }],
      pm: [{ p: 'bellyLying', min: 3 }, { p: 'reverse', min: 3, o: { hold: 10 } }, { p: 'cool', min: 3 }, { p: 'collect', min: 2 }, { p: 'nameFire', min: 1 }],
      extras: [
        { title: 'Ladder rung 1 · peak 5', when: 'Twice a week, never on a minimum day', text: 'Breath, release, one slow orbit at the pause.', stop: 'The target is never 9 or 10. At 9, stop everything and walk it off.', v: 2 },
        { title: 'Sharpening the knife, part A', when: 'Three evenings a week, never on an arousal session day', text: 'Massage and stretching, arousal at 4 or lower, firm pressure only.', verify: 'The massage count (the transcript reads "nine, nine, four times 36").', stop: 'Stop on any sharp pain, soreness or irritation. No devices, weights or added resistance of any kind.', v: 2 }] },

    { id: '2.1', days: '31 to 40', new: 'The orbit runs as one loop with the breath: 6 seconds up, 6 seconds down.',
      am: [{ p: 'smile', min: 2, o: { lines: ['front', 'middle', 'back'] }, full: true }, { p: 'belly', min: 2 }, { p: 'pelvic', min: 3, o: { hold: 10, rel: 10 } }, { p: 'orbitBreath', min: 5 }, { p: 'collect', min: 2 }, { p: 'work', min: 2 }],
      pm: [{ p: 'bellyLying', min: 3 }, { p: 'reverse', min: 3, o: { hold: 10 } }, { p: 'cool', min: 3 }, { p: 'collect', min: 2 }, { p: 'nameFire', min: 1 }],
      extras: [
        { title: 'Ladder rung 2 · peak 6', when: 'Twice a week', text: 'Redraw to the sacrum after releasing, once the number has fallen to about 5 or 6.', verify: 'The redraw intensity (about 30 percent) and the release-first order at 7 to 8.', stop: 'The target is never 9 or 10. Stop the draw on heat, pressure or a headache in the head. Never hold the breath.', v: 2 },
        { title: 'Sharpening the knife, part A', when: 'Three evenings a week, never on a session day', text: 'Massage and stretching, arousal at 4 or lower, firm pressure only.', verify: 'The massage count.', stop: 'Stop on any sharp pain. No devices, weights or added resistance.', v: 2 }] },

    { id: '2.2', days: '41 to 50', new: 'Spinal breathing may join before the orbit once Christopher confirms the movements.',
      am: [{ p: 'smile', min: 2, o: { lines: ['front', 'middle', 'back'] }, full: true }, { p: 'belly', min: 2 }, { p: 'spinal', min: 2, pending: true }, { p: 'pelvic', min: 3, o: { hold: 10, rel: 10 } }, { p: 'orbitBreath', min: 5 }, { p: 'collect', min: 2 }, { p: 'work', min: 2 }],
      pm: [{ p: 'bellyLying', min: 3 }, { p: 'reverse', min: 3, o: { hold: 10 } }, { p: 'cool', min: 3 }, { p: 'collect', min: 2 }, { p: 'nameFire', min: 1 }],
      extras: [
        { title: 'Ladder rung 2 · peak 6 to 7', when: 'Twice a week', text: 'Release first, then redraw to the sacrum.', stop: 'The target is never 9 or 10.', v: 2 },
        { title: 'Glans conditioning (optional)', when: 'Optional', text: 'A version adapted for this edition.', verify: 'The whole practice, adapted from the source talk.', stop: 'Stop on any soreness or irritation and skip for a week.', v: 2 },
        { title: 'Sharpening the knife, part A', when: 'Three evenings a week, never on a session day', text: 'Massage and stretching, arousal at 4 or lower.', verify: 'The massage count.', stop: 'Stop on any sharp pain.', v: 2 }] },

    { id: '2.3', days: '51 to 60', new: 'The mind leads the orbit. The breath goes natural.',
      am: [{ p: 'smile', min: 2, o: { lines: ['front', 'middle', 'back'] }, full: true }, { p: 'belly', min: 2 }, { p: 'pelvic', min: 3, o: { hold: 10, rel: 10 } }, { p: 'orbitMind', min: 5 }, { p: 'collect', min: 2 }, { p: 'work', min: 2 }],
      pm: [{ p: 'bellyLying', min: 3 }, { p: 'reverse', min: 3, o: { hold: 10 } }, { p: 'cool', min: 3 }, { p: 'collect', min: 2 }, { p: 'nameFire', min: 1 }],
      extras: [
        { title: 'Ladder rung 2 · redraw to the sacrum, then up the back', when: 'Twice a week', text: 'At the pause, release first, then draw to the sacrum and on up the back.', stop: 'The target is never 9 or 10. Never hold the breath.', v: 2 },
        { title: 'Sharpening the knife, part A', when: 'Three evenings a week', text: 'Arousal at 4 or lower.', verify: 'The massage count.', stop: 'Stop on any sharp pain.', v: 2 }] },

    { id: '3.1', days: '61 to 70',
      am: 'same', pm: 'same',
      extras: [
        { title: 'Ladder rung 3 · peak 7 to 8', when: 'Two to three times a week', text: 'Two waves per session.', stop: 'The target is never 9 or 10. At 9, stop everything and walk it off.', v: 2 },
        { title: 'Sharpening the knife, part A', when: 'Two evenings a week', text: 'Arousal at 4 or lower.', verify: 'The massage count.', stop: 'Stop on any sharp pain.', v: 2 }] },

    { id: '3.2', days: '71 to 80',
      am: 'same', pm: 'same',
      extras: [
        { title: 'Rung 3 · full redraw to the crown', when: 'Two to three times a week', text: 'Up the spine to the crown, down the front to the navel. Send it to work after each session.', stop: 'Heat, pressure or a headache in the head: stop the draw, keep it low, collect longer. Never clench jaw, fists or toes.', v: 2 },
        { title: 'Sharpening the knife, part A', when: 'Two evenings a week', text: 'Arousal at 4 or lower.', verify: 'The massage count.', stop: 'Stop on any sharp pain.', v: 2 }] },

    { id: '3.3', days: '81 to 90', new: 'A weekly review and plan. Rehearse the partner pause.',
      am: 'same', pm: 'same',
      extras: [
        { title: 'Partner pause rehearsal', when: 'Solo, this step', text: 'At about a 7: stop movement, breathe slowly, soften the floor with reverse Kegel breathing. Resume when the number falls to about 5.', stop: 'The target is never 9 or 10.', v: 2 },
        { title: 'Review and set the next 90 days', when: 'Once', text: 'Look back over the log. Choose what continues.', v: 3 }] }
  ],

  minimum: {
    note: 'Plus one slow orbit if there is time.',
    set: [{ p: 'belly', min: 4 }, { p: 'floorRelease', min: 2 }, { p: 'collect', min: 2 }]
  },

  rhythm: [
    'Five full days with the morning and evening sets.',
    'One minimum day: 8 minutes. It counts as practiced.',
    'One free day: no set. It counts as practiced when you tap Done.',
    'Arousal sessions: once a week from day 11, twice a week from day 21, two or three a week in Phase 3. Never on a minimum day.',
    'Sharpening the knife from day 21: three evenings a week in Phases 1 and 2, two in Phase 3, never on a session day.'
  ]
};
