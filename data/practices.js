/* Keep the Fire Sacred, Joey's edition: the practice library.
   Edit the words freely. Each practice:
     title    shown on Today and in the player
     kind     which animation plays (smile, belly, pelvic, release, way, orbit, cool, navel, work, name)
     o        settings for that animation (a set in plan.js can override any of them)
     label    "Tradition" (Chia, Universal Healing Tao) or "Ordinary physiology", shown above the how-to
     how      the steps, one line each
     stop     the stop rule, shown before the practice starts (leave out when there is none)
     verify   text shown as "Chris to confirm" until Christopher fills it from his own training */
window.PRACTICES = {

  smile: {
    title: 'The Inner Smile', kind: 'smile', o: { lines: ['front'] },
    label: 'Tradition · Mantak Chia, Universal Healing Tao',
    how: [
      'Sit at the front edge of the seat, feet flat, hands on the thighs. Tongue rests on the roof of the mouth.',
      'Bring to mind a face or a place that makes you smile for real. Let that smile into the eyes until they soften.',
      'Then follow the light down the front line: face, throat, heart, lungs, liver, kidneys, down to the sexual organs. Thank each one as the smile arrives.',
      'Breathe in as you smile into a place, breathe out as the smile flows down to the next. The lungs in the corner keep the pace.'
    ],
    howFull: [
      'Front line first, down to the sexual organs.',
      'Then the middle line: gather saliva, swallow it, and follow it down to the belly.',
      'Then the back line: down the spine, from the base of the skull to the sacrum.'
    ],
    stop: 'No stop rule. If the mind strains, soften and smile at the strain.'
  },

  belly: {
    title: 'Belly Breathing, Counted', kind: 'belly', o: { inh: 4, exh: 6 },
    label: 'Ordinary physiology · breath pacing',
    how: [
      'Hands on the lower belly. Tongue to the roof of the mouth.',
      'Breathe in through the nose at about 70 percent of a full breath: the belly expands, the pelvic floor softens and widens.',
      'Breathe out slowly: the belly relaxes, the floor gently rises by itself. Do not lift it.',
      'Count each full breath, 1 to 10, then start over. Lost count? Attention drifted. Start again at 1, no judgment.',
      'Slow belly breathing is a way to settle the body. Take it as a framing, not a promise.'
    ],
    stop: 'If the pelvis aches, stop, take five natural breaths, and halve the next session.'
  },

  bellyLying: {
    title: 'Belly Breathing, Lying Down', kind: 'belly', o: { inh: 4, exh: 6, rounds: 20 },
    label: 'Ordinary physiology · breath pacing',
    how: [
      'Lie on your back, knees bent or straight, hands on the lower belly.',
      'Breathe in at about 70 percent: belly rises, floor softens and widens.',
      'Breathe out slowly: belly falls, floor gently rises by itself.',
      'Twenty breaths, counted in tens. Lost count? Start the ten again, no judgment.'
    ],
    stop: 'If the pelvis aches, stop, take five natural breaths, and halve the next session.'
  },

  pelvic: {
    title: 'Pelvic Floor: Strength, Then Release', kind: 'pelvic',
    o: { pulses: 10, holds: 5, hold: 5, rel: 10, rk: 5, rkHold: 5, rkRest: 5, rounds: 1 },
    label: 'Ordinary physiology · standard pelvic floor training',
    how: [
      'The muscle is the one that would stop the flow of urine or hold back gas. Find it once that way, never as a regular exercise.',
      'Glutes, thighs and belly stay soft. Breathe through everything. Never hold the breath.',
      'Ten quick pulses: lift and let go, about one a second.',
      'Holds: breathe out as you lift and hold, then let it drop completely and rest the full release time.',
      'Then five reverse Kegels to finish soft: let the floor gently bulge and widen, like a balloon filling, never a strain.',
      'Cap for the whole day: about 60 to 100 contractions in total. If the holds leave the floor feeling tighter, drop them and keep only the release.'
    ],
    stop: 'Stop if you feel pain. If the floor still feels tight an hour later, or the perineum aches, halve the holds and double the release for three days.'
  },

  reverse: {
    title: 'Reverse Kegel, Front and Rear', kind: 'release', o: { reps: 8, hold: 5, rest: 5 },
    label: 'Ordinary physiology · standard pelvic floor training',
    how: [
      'Natural breath the whole time. No breath hold, ever.',
      'Front: think of speeding up the flow of urine, and let the front of the floor gently bulge and widen.',
      'Rear: think of the release of a bowel movement, and let the back of the floor gently bulge and widen.',
      'Eight reps, alternating front and rear. Gentle effort: a balloon expanding, not straining.',
      'Softening is the target, not force.'
    ],
    stop: 'Stop on head pressure, dizziness, straining or pain. Never hold the breath. If the effort makes the floor tighter, soften the effort.'
  },

  floorRelease: {
    title: 'Floor Release', kind: 'release', o: { reps: 6, hold: 5, rest: 5 },
    label: 'Ordinary physiology · standard pelvic floor training',
    how: [
      'Natural breath. Drop the jaw, soften the belly.',
      'Front, then rear: let the floor gently bulge and widen, as if beginning to urinate. No pushing.',
      'Six easy reps, then rest and breathe.'
    ],
    stop: 'Stop on head pressure, dizziness, straining or pain. Never hold the breath.'
  },

  orbitLower: {
    title: 'The Lower Orbit', kind: 'way',
    o: { route: ['navel', 'sexual', 'perineum', 'sacrum', 'mingmen', 'navel'], stops: ['navel', 'perineum', 'sacrum'], breaths: 3, travel: 5, loop: true },
    label: 'Tradition · Mantak Chia, Universal Healing Tao',
    how: [
      'Tongue to the roof of the mouth, just behind the teeth. That closes the circuit.',
      'Start at the navel. Three slow breaths there.',
      'Let the attention sink to the perineum, the floor between the legs. Three slow breaths.',
      'Then the sacrum, the flat bone at the base of the spine. Three slow breaths.',
      'Back to the navel, and around again. Feel for warmth, tingling, fullness, or simply attention.'
    ],
    stop: 'Heat, pressure or a headache means come down, collect at the navel longer, and skip upward work for the day. Never hold the breath.'
  },

  orbitBack: {
    title: 'The Orbit: Up the Back', kind: 'way',
    o: { route: ['navel', 'sexual', 'perineum', 'sacrum', 'mingmen', 't11', 'c7', 'jade', 'crown'], stops: ['perineum', 'sacrum', 'mingmen', 't11', 'c7', 'jade', 'crown'], breaths: 3, travel: 4, settle: true },
    label: 'Tradition · Mantak Chia, Universal Healing Tao',
    how: [
      'Tongue to the roof of the mouth.',
      'From the navel, sink to the perineum. Then rise up the back one point at a time, three slow breaths at each: sacrum, Ming Men (behind the navel), T11 (middle of the back), C7 (base of the neck), Jade Pillow (base of the skull), crown.',
      'From the crown, let it settle down the front to the navel without stopping.',
      'Collect at the navel comes next. Never leave the energy in the head.'
    ],
    stop: 'Heat, pressure or a headache in the head, dizziness or chest tightness: come down, collect at the navel longer, and skip upward work for the day. Never hold the breath.'
  },

  orbitPoints: {
    title: 'The Orbit as One Loop', kind: 'way',
    o: { route: ['perineum', 'sacrum', 'mingmen', 't11', 'c7', 'jade', 'crown', 'third', 'palate', 'throat', 'heart', 'solar', 'navel', 'sexual', 'perineum'], stops: ['perineum', 'sacrum', 'mingmen', 't11', 'c7', 'jade', 'crown', 'third', 'palate', 'throat', 'heart', 'solar', 'navel', 'sexual'], breaths: 1, travel: 2, loop: true },
    label: 'Tradition · Mantak Chia, Universal Healing Tao',
    how: [
      'Tongue to the roof of the mouth.',
      'Up the back, one breath at each point: perineum, sacrum, Ming Men, T11, C7, Jade Pillow, crown.',
      'Down the front, one breath at each point: mid-eyebrow, palate, throat, heart, solar plexus, navel, sexual center.',
      'The two lines now join into one loop. Around again.'
    ],
    stop: 'Heat, pressure or a headache in the head, dizziness or chest tightness: come down, collect at the navel longer, and skip upward work for the day. Never hold the breath.'
  },

  orbitBreath: {
    title: 'The Microcosmic Orbit', kind: 'orbit', o: { T: 6 },
    label: 'Tradition · Mantak Chia, Universal Healing Tao',
    how: [
      'Tongue to the roof of the mouth.',
      'Inhale for about 6 seconds and rise up the spine: perineum, sacrum, Ming Men, T11, C7, Jade Pillow, crown.',
      'Exhale for about 6 seconds and descend the front: mid-eyebrow, palate, throat, heart, solar plexus, navel, sexual center.',
      'One loop per breath. Stay with any point that catches.'
    ],
    stop: 'Heat, pressure or a headache in the head, dizziness or chest tightness: come down, collect at the navel longer, and skip upward work for the day. Never hold the breath.'
  },

  orbitMind: {
    title: 'The Orbit, Mind-Led', kind: 'orbit', o: { T: 6, natural: true },
    label: 'Tradition · Mantak Chia, Universal Healing Tao',
    how: [
      'Tongue to the roof of the mouth.',
      'Let the breath go natural. The mind leads the loop: up the back, down the front.',
      'The light shows the pace. Your breath does not need to match it.'
    ],
    stop: 'Heat, pressure or a headache in the head, dizziness or chest tightness: come down, collect at the navel longer, and skip upward work for the day.'
  },

  cool: {
    title: 'The Cool Draw (Testicle Breathing)', kind: 'cool',
    label: 'Tradition · Mantak Chia, Universal Healing Tao',
    how: [
      'Sit at the front edge of the chair. Loose clothes. Tongue up. No arousal.',
      'Inhale and gently draw the testicles up toward the body, leading a sense of coolness to the perineum and the sacrum.',
      'Exhale and let them lower while the coolness rests at the sacrum.',
      'Nine draws, then lead the sensation up the spine and home to the navel. Soft: more mind than muscle.'
    ],
    stop: 'Heat, pressure or a headache means come down, collect at the navel longer, and ease off.'
  },

  collect: {
    title: 'Collect at the Navel', kind: 'navel',
    label: 'Tradition · Mantak Chia, Universal Healing Tao',
    how: [
      'Both palms over the navel, right hand over left.',
      'With the mind, spiral outward clockwise 36 times, no wider than the heart above and the pubic bone below.',
      'Then spiral back inward the other way 24 times.',
      'Rest the energy about an inch and a half behind the navel. Smile into it.',
      'Breathe normally. This closes every session, without exception.'
    ]
  },

  work: {
    title: 'Send It to Work', kind: 'work',
    label: 'Ordinary practice · putting the energy into the business',
    how: [
      'Name the first concrete action on the most important creative task today. One line.',
      'When the set ends, start a 25-minute work block and begin that action.',
      'Note whether the energy felt like it moved up. A tap is enough.'
    ]
  },

  nameFire: {
    title: 'Name What Raised the Fire', kind: 'name',
    label: 'The daily check',
    how: [
      'Look back over the day without judging it.',
      'Tap whatever raised the fire, if anything did. "Nothing clear" is a good answer.',
      'Set today\'s number if you like. Then rest.'
    ]
  },

  spinal: {
    title: 'Spinal Breathing (Crane Neck and Turtle Neck)', kind: 'pending',
    label: 'Tradition · Mantak Chia, Universal Healing Tao',
    how: ['One hand on the sacrum and coccyx, one on the base of the skull.'],
    verify: 'The movements for crane neck and turtle neck. Until they are confirmed, this practice stays out of the set.'
  }
};
