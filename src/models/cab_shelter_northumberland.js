// Our own work, worked out from numbers.
import { shelter } from './_shelter.js';
export const meta = {
  id: 'cab_shelter_northumberland', name: 'Cabmen’s Shelter, Northumberland Avenue',
  about: 'Cabbies’ shelters stood on the public road, so none could be bigger than a horse and cart. Only 13 of about 61 survive.',
  kind: 'landmark', at: [51.50678, -0.12298], replaces: [25034],
};
export const build = shelter({ turn: -.3155, at: [-.275, 1.6], door: 'nz', hatch: 'px', roof: 0x5a5845 });
