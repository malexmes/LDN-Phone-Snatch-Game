// A tiny two-box car with its wheels right out at the corners. Our own work, worked out from numbers.
import { classic } from './_classic.js';
export const meta = {
  id: 'mini', name: 'Classic Mini', kind: 'vehicle',
  about: 'Launched in 1959 at just over three metres long: turning the engine sideways left most of the car for people and luggage.',
  demo: { speed: 5, brake: 0 },
};
export const build = (k, detail) => classic(k, !!detail, { number: 'BYK 166D', roof: 0xe9e4d6, wheel: [.25, -1.03, 1.0, .64], lampY: .6, tailY: .55, lampX: .5, doors: [-.42, .42],
  rows: [[-1.5, .6, 0.33, .7], [-1.42, .66, 0.29, .76], [-1.1, .69, 0.27, .81], [-.4, .7, 0.26, .84], [.6, .7, 0.26, .84], [1.2, .68, 0.28, .82], [1.46, .62, 0.35, .74]], cab: { lo: [.62, .6, -.62, 1.28], hi: [.52, .51, -.28, 1.0], y0: .82, y1: 1.27, panes: [[.05, .5], [.55, .93]] } });
