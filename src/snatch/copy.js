// Vigilante Man: every word the player reads. He takes stolen phones back from thieves, badly, and hands them in. Handsets and people are invented; any likeness is a coincidence.

export const TITLE = 'Vigilante Man';
export const STRAP = 'Getting your phone back. Eventually.';
export const FICTION = 'A silly work of fiction. If your phone is stolen, tell the police and leave the cape at home.';
/** Who made it, and where the source, the licence and the feedback page are. Change these in a fork. */
export const MAKER = 'Andrew Jude Rajanathan';
export const BYLINE = 'A game by ' + MAKER;
export const REPO = 'https://github.com/malexmes/LDN-Phone-Snatch-Game'; // where the source lives. GitHub forwards this address if the repository is renamed.

/** name, worth in pounds, how common, tracked: its owner can see where it is. */
export const HANDSETS = [
  { name: 'Brick 110', worth: 15, common: 5, note: 'The battery lasts a fortnight' },
  { name: 'Hand-me-down', worth: 35, common: 8, note: 'Cracked corner to corner' },
  { name: 'Tamar A3', worth: 110, common: 12, note: 'Sensible' },
  { name: 'Tamar Nine', worth: 320, common: 11, note: 'Last year’s best' },
  { name: 'Lumen Air', worth: 480, common: 10, note: 'Thin as a biscuit' },
  { name: 'Quince 7', worth: 640, common: 10, note: 'Everybody has one' },
  { name: 'Lumen Ultra', worth: 820, common: 6, note: 'Three cameras and a torch' },
  { name: 'Quince 7 Titan', worth: 1150, common: 4, note: 'Costs more than the bike' },
  { name: 'Origami Fold', worth: 1400, common: 2, note: 'Folds. Mostly.' },
  { name: 'Work phone', worth: 80, common: 7, tracked: true, note: 'The IT desk can see where it is' },
];

/** What the owner is doing, by how they hold it. */
export const DOING = {
  down: ['Guessing the passcode', 'Reading somebody’s texts', 'Admiring somebody’s dog photos', 'Changing the ringtone', 'Losing at a word game', 'Deleting an alarm', 'Ordering a kebab on it', 'Failing the face unlock'],
  call: ['Pretending it is theirs', 'On hold to a fence', 'Telling Nan it is a bargain', 'Bragging'],
  sit: ['Sat guessing the passcode', 'Sat admiring the haul', 'Sat with somebody’s podcast'],
  up: ['Looking shifty', 'Whistling innocently', 'Has seen the cape'],
}

/** What the thieves go by. A name is given out by number and never by looks. */
export const CROOKS = ['Butterfingers', 'The Magpie', 'Sticky Mitts', 'Captain Pilfer', 'Nifty Pockets', 'The Phantom Borrower', 'Finders Keepers', 'The Kerb Weasel', 'Professor Swag', 'Light Fingers', 'The Tea Leaf', 'Whoops Mine Now', 'The Second-Hand Baron', 'Tiptoes', 'Doctor Snaffle', 'The Biscuit Bandit'];

/** Shouted after the bike. */
export const SHOUTS = ['Curses!', 'I was minding it!', 'It fell into my hand!', 'I nearly had the passcode!', 'Foiled by a man on a hire bike!', 'You and your cape!', 'I’d only just nicked that!', 'This is not a good look for me!', 'My mum thinks I’m in sales!', 'Fair cop!'];
export const KEPT = ['Finders keepers!', 'What cape?', 'Never seen it before!', 'It’s my cousin’s!'];
export const KNOCKED = ['Watch it!', 'Mind the cape!', 'Some hero!'];
/** Said by somebody who will not let go, by somebody who has decided to do something about it, and by somebody who has. */
export const TUG = ['Get off!', 'I stole it first!', 'Let go!', 'Not the screen protector!', 'It’s a gift!'];
export const SQUARE = ['Right. Off the bike.', 'Come here, Capey!', 'I do boxercise!', 'Nice pants!', 'Unhand my swag!'];
export const TAUNTS = ['Crime pays!', 'I’ll have those back.', 'Up, up and a puddle!', 'Mind your cape!'];
/** The struggle and the fight, on the glass: the prompt, and what is written on the buttons. */
export const QTE = { tug: 'Tug of war', mash: 'Tap Pull!', time: 'Pull on green', pull: 'Pull', fight: 'Fight', up: 'Get up!', ready: 'Here it comes', left: 'Dodge left', right: 'Dodge right', block: 'Block!', now: 'Shove!', shove: 'Shove', dodge: 'Dodge', guard: 'Block', again: 'That landed', more: 'Again!', free: 'Broke free', down: 'Down you go', level: 'Level', hits: 'Hits taken', row: 'In a row' };
/** The level, 1 to 5, said as it rises. Every phone rescued raises it: the thieves get cannier and the Constabulary, which does not approve of capes, keener. */
export const LEVELS = [
  ['Level 1', 'They have not heard of you.'],
  ['Level 2: word is out', 'Thieves hold on harder. The Constabulary looks twice.'],
  ['Level 3: a known cape', 'More of them fight, and faster. More is seen.'],
  ['Level 4: a nuisance', 'They swing in twos. Patrol cars are quicker.'],
  ['Level 5: a legend', 'Every thief fights. Everybody wants a word.'],
]
/** Shouted by the superfan, a courier with a camera on his helmet who wants to film the cape. An invented character: no real person is meant. */
export const SPOTTED = ['It’s Vigilante Man!', 'Do the pose!', 'Look, the cape!', 'One selfie!', 'Smile for the channel!', 'He’s over here, everyone!'];

/** The heat meter, by whole level. */
export const HEAT_WORDS = ['Nobody’s looking', 'Somebody pointed', 'Reported', 'Told to stop it', 'All units', 'Whole borough'];

export const SAY = {
  go: 'To the rescue!',
  clean: 'Clean',
  rough: 'Rescued',
  kept: 'They held on',
  won: 'Justice!',
  pulled: ['Pulled off the bike', 'Dodge or block, then shove.'],
  dodged: 'Dodged',
  blocked: 'Blocked',
  ouch: 'Ouch',
  struck: 'That landed',
  beaten: 'Outdone by villainy',
  free: 'Broke free',
  shoved: ['You got away', 'Back on the bike.'],
  backed: ['They backed off', 'Back on the bike.'],
  nothing: 'There was nothing to take.',
  level: (n, bonus) => `Level ${n}${bonus ? ` · +${bonus}%` : ''}`,
  reached: n => `You reached level ${n} of 5.`,
  whiff: 'Nothing there',
  theirs: 'That one is their own',
  knock: 'That was a person',
  tracked: ['Tracked phone', 'It is telling everybody where you are. Hand it in.'],
  patrol: ['Patrol car', 'They saw the cape.'],
  pursuit: ['Constabulary', 'Capes are not allowed. They cannot follow through parks and alleys.'],
  lost: ['Lost them', ''],
  letOff: ['A stern word', 'They keep the bag and let you off. After three minutes there are no more warnings.', 'They let you off. After three minutes there are no more warnings.'],
  shy: ['The desk is shut', 'Not with a siren this close.'],
  shyFilm: ['The desk is shut', 'Not with a camera outside.'],
  spotter: ['A superfan has seen you', 'He wants a video of the cape. Lose him.'],
  filmed: ['You are trending', 'Everybody knows where you are now.'],
  shook: ['Superfan shaken off', ''],
  film: 'Being filmed',
  empty: ['Nothing to hand in', 'Fill the bag first.'],
  fast: ['Too fast', 'Roll up slowly.'],
  banked: 'Handed in',
  spill: ['You came off', 'The best phone in the bag is gone.'],
  spillEmpty: ['You came off', ''],
  collar: 'They want a word',
  last: 'Thirty seconds',
}

/** How a run ends. */
export const ENDS = {
  time: ['Time', 'Vigilante Man is wanted home for tea.'],
  nicked: ['Told off', 'The bag goes back by the proper channels. The thanks you have already had are yours.'],
};

/** Pounds of thanks needed for each rank, lowest first. */
export const RANKS = [
  [0, 'Man in a cape'], [300, 'Concerned citizen'], [1200, 'Neighbourhood botherer'], [3000, 'Known to police'], [6000, 'Friend of the kerb'], [10000, 'Guardian of the group chat'], [16000, 'The one in the papers'], [26000, 'Hero, apparently'], [40000, 'Legend of Lost Property'],
]

export const HOW = [
  ['Spot a thief', 'The marked ones are holding phones that are not theirs. Ride within arm’s reach. Everybody else is just out for a walk.'],
  ['Wait for green', 'A green marker means they are busy with the passcode. Amber means they have seen the cape: expect a struggle.'],
  ['Win the struggle', 'Some thieves hold on. Hammer Pull, or pull when the needle is on green. Lose, and they may pull you off the bike: dodge or block, then shove. Take two and they have the lot back.'],
  ['Hand it in', 'Take the phones to Lost Property, the green beam, and their owners say thank you in pounds. Roll in slowly.'],
  ['Watch the heat', 'The Constabulary does not hold with capes. Every rescue raises the heat. Each bar adds 20% to the next reward, and makes the patrol cars faster. They keep to the road: you do not have to.'],
  ['Mind the level', 'Every phone you rescue raises the level, from 1 to 5, and it never comes down. Thieves hold on more often and harder, more of them fight, and they swing faster and in twos and threes. Patrol cars see more, forget less and drive faster.'],
]

export const TIPS = [
  'Faster passes pay more.', 'Heat pays: every bar adds 20% to the next reward.', 'A phone won in a struggle pays a quarter more.', 'Thieves on benches never put up a fight.', 'Lose a fight and the whole bag goes, with a share of your thanks: half of it at level 5.', 'The level rises with every phone and never falls. Hand in often: a lost fight takes the bag.', 'Rescues in a row build a chain. A fumble breaks it.', 'A work phone is tracked: heat climbs until you hand it in.', 'Come off the bike and you drop your best phone.', 'Ringing the bell makes thieves look up. Do not ring the bell.',
  'Parks, alleys and the wrong way down a one-way street all lose a patrol car.', 'Lost Property will not open the door with a siren outside.', 'What is still in the bag at the end counts for half.', 'Never iron a cape while wearing it.',
]

/** Where a run can start: name, lat, lon, facing in degrees, the piece of map it needs, a line for the menu. */
/** Who you ride as. The first is what a new player gets.
 *  body: anybody in src/people/cast.js; pal: which of their sets of colours; tone: colours of your own by slot (skin, hair, top, jacket, bottom, shoes, acc, acc2).
 *  Without a body it is the city's own rider. The arms seen from the saddle take their colours from the body. Nobody here is a real person. */
export const RIDERS = [
  { id: 'man', name: 'Vigilante Man', body: 'hoodie_man', pal: 1, tone: { top: 0x1f5a57, bottom: 0x2a2c38, shoes: 0xe0a21b, acc: 0xe0a21b } },
  { id: 'woman', name: 'Vigilante Woman' },
];
export const PATCHES = [
  { id: 'westend', name: 'West End', at: [51.51005, -.13456, 60], line: 'Theatres, tourists and a thief on every corner.' },
  { id: 'sjw', name: 'St John’s Wood', at: [51.5328, -.1698, 143], piece: 'north', line: 'The High Street, the cricket ground and the famous crossing.' },
  { id: 'primrose', name: 'Primrose Hill', at: [51.54167, -.15677, 215], piece: 'north', line: 'The hill, the zoo and Regent’s Park Road.' },
  { id: 'swiss', name: 'Swiss Cottage', at: [51.5422, -.1751, 8], piece: 'north', line: 'Finchley Road at rush hour.' },
  { id: 'hampstead', name: 'Hampstead', at: [51.55546, -.17529, 288], piece: 'north', line: 'The village, the Heath and the long way down.' },
  { id: 'southbank', name: 'South Bank', at: [51.5062, -.1166, 250], line: 'The river walk, and nowhere for a patrol car to follow.' },
];

/** Lost Property desks, where phones are handed in: name, lat, lon. The door is put on the nearest street. */
export const FENCES = [
  ['Lost Property, Soho', 51.5136, -.1337], ['Lost Property, Covent Garden', 51.5123, -.1226], ['Lost Property, Waterloo', 51.5033, -.1128], ['Lost Property, Mayfair', 51.5101, -.1466], ['Lost Property, Fitzrovia', 51.5192, -.1372],
  ['Lost Property, Borough', 51.5052, -.0912], ['Lost Property, Pimlico', 51.4902, -.1403], ['Lost Property, Kensington', 51.4977, -.1752], ['Lost Property, King’s Cross', 51.5301, -.1226], ['Lost Property, Marylebone', 51.5196, -.1541],
  ['Lost Property, Westminster', 51.4975, -.1322], ['Lost Property, Bankside', 51.5065, -.1001], ['Lost Property, Holborn', 51.5176, -.1183], ['Lost Property, Belgravia', 51.4985, -.1541],
  ['Lost Property, St John’s Wood', 51.5338, -.1702], ['Lost Property, Primrose Hill', 51.5412, -.1557], ['Lost Property, Swiss Cottage', 51.5441, -.1741], ['Lost Property, Finchley Road', 51.5492, -.1829], ['Lost Property, Hampstead', 51.5566, -.1768],
  ['Lost Property, South End Green', 51.5543, -.1662], ['Lost Property, Maida Vale', 51.5289, -.1832], ['Lost Property, Belsize Park', 51.5489, -.1652], ['Lost Property, Abbey Road', 51.5372, -.1795], ['Lost Property, Regent’s Park', 51.5265, -.1575],
  // close to each start: a phone builds one patch at a time, and a run needs more than one place to hand phones in (src/region.js)
  ['Lost Property, Chinatown', 51.5117, -.1311], ['Lost Property, St James’s', 51.5072, -.1352], ['Lost Property, Golden Square', 51.5118, -.1372],
  ['Lost Property, Wellington Road', 51.5347, -.1740], ['Lost Property, Allitsen Road', 51.5325, -.1668], ['Lost Property, St John’s Wood Road', 51.5300, -.1722],
  ['Lost Property, Gloucester Avenue', 51.5409, -.1525], ['Lost Property, Chalk Farm', 51.5441, -.1538], ['Lost Property, Fitzroy Road', 51.5397, -.1552],
  ['Lost Property, Eton Avenue', 51.5446, -.1716], ['Lost Property, College Crescent', 51.5449, -.1766], ['Lost Property, Belsize Road', 51.5410, -.1790],
  ['Lost Property, Church Row', 51.5556, -.1795], ['Lost Property, Well Walk', 51.5585, -.1730], ['Lost Property, Downshire Hill', 51.5564, -.1712],
  ['Lost Property, Gabriel’s Wharf', 51.5080, -.1100], ['Lost Property, Cornwall Road', 51.5055, -.1105], ['Lost Property, Belvedere Road', 51.5040, -.1172],
];
