/* Keep the Fire Sacred, Joey's edition: the tracker's chips and menus.
   Plain text only. The app never shows, links or suggests explicit material. */
window.TRACKER = {
  triggers: [
    { id: 'emotion', label: 'An uncomfortable emotion I was avoiding', sub: ['lonely', 'anxious', 'angry', 'sad', 'ashamed', 'numb', 'bored'] },
    { id: 'image', label: 'A sexual image or thought' },
    { id: 'stress', label: 'Stress or overwork' },
    { id: 'boredom', label: 'Boredom or procrastination' },
    { id: 'physical', label: 'Physical (morning, full bladder, tight clothing)' },
    { id: 'person', label: 'Seeing or thinking about a specific person' },
    { id: 'nothing', label: 'Nothing clear' },
    { id: 'other', label: 'Other' }
  ],
  creative: ['Low', 'Steady', 'High'],
  energyUp: ['Yes', 'A little', 'No'],
  releaseContext: [
    { id: 'partner', label: 'With a partner' },
    { id: 'choice', label: 'My choice' },
    { id: 'unplanned', label: 'Unplanned' }
  ],
  stateBefore: ['Tired', 'Scrolling', 'Lonely', 'Overfull', 'Celebrating', 'Stressed', 'Other'],

  /* the transmute menu: plain text and a timer. kind is "physical", "creative" or "quiet" */
  outlets: [
    { id: 'pushups', label: 'Push-ups', min: 10, kind: 'physical', how: 'Two to four easy sets. Rest between them.' },
    { id: 'write3', label: 'Write for three minutes', min: 3, kind: 'creative', how: 'How it feels, and what is under it. Nobody reads it.' },
    { id: 'orbit1', label: 'One slow orbit', min: 1, kind: 'quiet', how: 'Tongue up. Up the back on the inhale, down the front on the exhale, then hands on the navel.' },
    { id: 'plank', label: 'A core move (plank)', min: 10, kind: 'physical', how: 'Short holds, easy breath, rest between.' },
    { id: 'squats', label: 'Squats or stairs', min: 10, kind: 'physical', how: 'Easy to moderate. Finish calmer than you started.' },
    { id: 'walk', label: 'A brisk walk', min: 10, kind: 'physical', how: 'Out the door. Eyes on the horizon.' },
    { id: 'verse', label: 'Write a poem or a verse', min: 20, kind: 'creative', how: 'Twenty minutes at most, then back to work.' },
    { id: 'sprint', label: 'A 10-minute work sprint', min: 10, kind: 'creative', how: 'One task you choose. Start with the first concrete action.' },
    { id: 'rkegel', label: 'Reverse Kegel breathing (the quiet option)', min: 2, kind: 'quiet', how: 'Natural breath. Let the floor soften and widen. No strain, no breath hold.' }
  ],
  outletSafety: 'Stop any exercise on pain, dizziness or chest tightness. Keep effort easy to moderate and finish calmer than you started. Exercise is never a punishment.',
  defaultFavorites: ['pushups', 'write3', 'orbit1'],
  defaultParked: ['Making hip-hop with AI music tools', 'A guitar, in January', 'Learning steel mace (with proper technique from a qualified teacher first)']
};
