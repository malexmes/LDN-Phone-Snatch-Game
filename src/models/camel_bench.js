// A slatted seat between two kneeling iron camels, on a granite step. People sit facing -z. Our own work, worked out from numbers.
import { bag, carved, figure, cap, ell, both, chain } from './_own.js';
export const meta = {
  id: 'camel_bench', name: 'Camel bench', kind: 'street',
  about: "George Vulliamy's Embankment benches rest on kneeling cast-iron camels, an Egyptian touch to go with Cleopatra's Needle.",
};
const camel = () => [ell([0, .36, .02], [.1, .15, .3], [0, 0, 0], .06), ell([0, .52, .06], [.07, .13, .11], [0, 0, 0], .05), ...both([cap([.09, .28, -.16], [.1, .07, -.32], .06, .04), cap([.1, .07, -.32], [.1, .06, -.06], .045, .035), cap([.09, .26, .2], [.11, .07, .06], .075, .045), cap([.11, .07, .06], [.11, .06, .34], .045, .035)]), ...chain([[0, .36, -.26], [0, .34, -.44], [0, .52, -.52], [0, .66, -.5]], [.08, .065, .05, .05], 9, .04), cap([0, .68, -.49], [0, .63, -.62], .055, .035), ...both([cap([.035, .73, -.46], [.045, .77, -.44], .015, .008)]), chain([[0, .4, .3], [0, .3, .36], [0, .14, .35]], [.025, .02, .02], 4, .02)].flat();
export async function build(k, detail) {
  const far = !!detail, { box, put } = k, { parts, add } = bag(), W = 0x5b3b28; add('plain', box(3.02, .1, 1.3, 0x8f8b84, 0, .03, 0));
  const c = figure(k, camel(), far ? .045 : .02, far ? .045 : .02, carved(k, 0x23262a)); for (const s of [-1, 1]) add('paint', put(k.copy(c), { at: [s * 1.2, .08, .04] })); add('paint', box(.06, .38, .06, 0x23262a, 0, .24, -.12), box(.06, .38, .06, 0x23262a, 0, .24, .26), box(2.4, .04, .05, 0x23262a, 0, .4, -.12), box(2.4, .04, .05, 0x23262a, 0, .4, .22));
  for (let i = 0; i < 5; i++) add('timber', box(2.32, .035, .075, W, 0, .465, -.22 + i * .1)); for (let i = 0; i < 4; i++) add('timber', put(box(2.32, .075, .035, W), { at: [0, .57 + i * .1, .27 + i * .032], rot: [.3, 0, 0] })); for (const s of [-1, 0, 1]) add('paint', put(box(.05, .48, .04, 0x23262a), { at: [s * 1.1, .67, .33], rot: [.3, 0, 0] }));
  return { parts };
}
