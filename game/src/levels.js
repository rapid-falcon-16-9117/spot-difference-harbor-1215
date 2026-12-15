// Six hand-painted scenes, seven planted differences apiece: 42 finds in all.
// Coordinates live in each panel's 600x440 logical space; r is the click radius.
const PANEL_W = 600;
const PANEL_H = 440;

const LEVELS = [
  {
    id: 'harbor', name: 'Harbor Dawn', place: 'Mirror Quay', seconds: 150, radius: 34,
    blurb: 'Fishing boats, one lighthouse, and a sun that cannot agree with itself.',
    diffs: [
      { id: 'sun', x: 492, y: 74, label: 'the sun grew' },
      { id: 'sail', x: 178, y: 252, label: 'sail changed colour' },
      { id: 'crates', x: 438, y: 362, label: 'a crate vanished' },
      { id: 'gull', x: 322, y: 92, label: 'an extra gull' },
      { id: 'tower', x: 78, y: 196, label: 'lighthouse stripes' },
      { id: 'pennant', x: 278, y: 138, label: 'pennant missing' },
      { id: 'buoy', x: 368, y: 392, label: 'buoy repainted' },
    ],
  },
  {
    id: 'market', name: 'Market Noon', place: 'Twelve-Stall Lane', seconds: 140, radius: 32,
    blurb: 'Awnings, pumpkins and one cat who was definitely not there before.',
    diffs: [
      { id: 'awning', x: 150, y: 150, label: 'awning stripes' },
      { id: 'pumpkins', x: 452, y: 368, label: 'pumpkin pile shrank' },
      { id: 'cat', x: 512, y: 286, label: 'a cat appeared' },
      { id: 'sign', x: 300, y: 96, label: 'stall number changed' },
      { id: 'lantern', x: 430, y: 178, label: 'lantern moved' },
      { id: 'parasol', x: 96, y: 292, label: 'parasol repainted' },
      { id: 'cage', x: 232, y: 330, label: 'birdcage empty' },
    ],
  },
  {
    id: 'garden', name: 'Garden Party', place: 'The Long Lawn', seconds: 130, radius: 30,
    blurb: 'Bunting, a fountain, and apples with a mind of their own.',
    diffs: [
      { id: 'flowers', x: 118, y: 376, label: 'flower bed recoloured' },
      { id: 'can', x: 486, y: 372, label: 'watering can gone' },
      { id: 'butterfly', x: 352, y: 128, label: 'extra butterfly' },
      { id: 'apples', x: 512, y: 168, label: 'apples turned gold' },
      { id: 'cushion', x: 262, y: 332, label: 'bench cushion' },
      { id: 'fountain', x: 300, y: 212, label: 'fountain droplet' },
      { id: 'picket', x: 66, y: 282, label: 'a picket missing' },
    ],
  },
  {
    id: 'bakery', name: 'Bakery Row', place: 'Croissant Corner', seconds: 120, radius: 29,
    blurb: 'Warm windows, a bicycle, and cakes that multiply after dark.',
    diffs: [
      { id: 'croissant', x: 150, y: 92, label: 'sign croissant' },
      { id: 'cakes', x: 170, y: 262, label: 'one more cake' },
      { id: 'door', x: 330, y: 300, label: 'door repainted' },
      { id: 'bicycle', x: 508, y: 348, label: 'bicycle basket' },
      { id: 'lamp', x: 520, y: 170, label: 'street lamp lit' },
      { id: 'windowcat', x: 436, y: 258, label: 'cat in the window' },
      { id: 'bunting', x: 300, y: 200, label: 'bunting flag swapped' },
    ],
  },
  {
    id: 'observatory', name: 'Observatory Hill', place: 'Comet Watch', seconds: 110, radius: 27,
    blurb: 'A dome, a telescope, and a moon that changed its mind.',
    diffs: [
      { id: 'moon', x: 96, y: 82, label: 'moon phase flipped' },
      { id: 'telescope', x: 392, y: 196, label: 'telescope tilted' },
      { id: 'comet', x: 452, y: 92, label: 'comet vanished' },
      { id: 'domewindow', x: 238, y: 238, label: 'dome window dark' },
      { id: 'rocketflag', x: 520, y: 268, label: 'rocket flag missing' },
      { id: 'pine', x: 70, y: 330, label: 'a pine is missing' },
      { id: 'stars', x: 300, y: 70, label: 'star cluster grew' },
    ],
  },
  {
    id: 'fair', name: 'Night Fair Finale', place: 'Ferris Field', seconds: 100, radius: 25,
    blurb: 'Every light is on, every stall is shouting, and seven things are lying.',
    diffs: [
      { id: 'wheel', x: 246, y: 147, label: 'ferris cabin colour' },
      { id: 'balloons', x: 470, y: 112, label: 'a balloon escaped' },
      { id: 'tent', x: 330, y: 300, label: 'tent stripe swapped' },
      { id: 'carousel', x: 536, y: 330, label: 'carousel horse' },
      { id: 'firework', x: 360, y: 76, label: 'firework burst' },
      { id: 'ticket', x: 84, y: 368, label: 'ticket booth sign' },
      { id: 'stringlights', x: 262, y: 118, label: 'a bulb went out' },
    ],
  },
];

const TOTAL_DIFFS = LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);
