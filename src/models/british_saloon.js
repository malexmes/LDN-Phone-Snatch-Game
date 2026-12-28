// An upright family saloon: bonnet, cabin, boot, and a strip of chrome down the side. Our own work, worked out from numbers.
import { classic } from './_classic.js';
export const meta = {
  id: 'british_saloon', name: 'Sixties family saloon',
  about: "In the 1960s Britain's favourite family car was a small saloon sold under six different badges, from plain to posh.",
  kind: 'vehicle', demo: { roll: .3, brake: 0 },
};
export async function build(k, detail) {
  const c = classic(k, !!detail, { number: 'FLD 63C', wheel: [.29, -1.2, 1.15, .715], lampY: .66, tailY: .66, lampX: .56, doors: [-.6, .12, .72],
    rows: [[-1.86, .68, 0.37, .78], [-1.78, .73, 0.32, .84], [-1.2, .765, 0.29, .88], [-.4, .775, 0.28, .9], [.8, .775, 0.28, .9], [1.5, .75, 0.30, .88], [1.8, .72, 0.37, .82]], cab: { lo: [.69, .68, -.72, 1.14], hi: [.57, .57, -.3, .74], y0: .89, y1: 1.33, panes: [[.05, .47], [.52, .92]] } });
  for (const s of [-1, 1]) c.parts.chrome.push(k.box(.012, .022, 2.6, 0xc9cdd0, s * .778, .7, .1)); return c;
}
