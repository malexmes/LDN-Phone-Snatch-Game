// Our own work, worked out from numbers.
import { shelter } from './_shelter.js';
export const meta = {
  id: 'cab_shelter_russell', name: 'Cabmen’s Shelter, Russell Square',
  about: 'A charity fund began building these huts in 1875 to give cab drivers a hot meal, a warm seat and no strong drink.',
  kind: 'landmark', at: [51.521935, -0.127678], replaces: [16152],
};
export const build = shelter({ turn: .7106, at: [.475, -.125], door: 'pz', hatch: 'nx', gable: 1, roof: 0x4a4744 });
