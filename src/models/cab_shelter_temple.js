// Our own work, worked out from numbers.
import { shelter } from './_shelter.js';
export const meta = {
  id: 'cab_shelter_temple', name: 'Cabmen’s Shelter, Temple Place',
  about: 'Only licensed taxi drivers may sit down inside. Everybody else buys tea and bacon rolls through the hatch.',
  kind: 'landmark', at: [51.511038, -0.114694], replaces: [16422],
};
export const build = shelter({ turn: .341, at: [.85, .5], door: 'pz', hatch: 'nx', roof: 0x55524c });
