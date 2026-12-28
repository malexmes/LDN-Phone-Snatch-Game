// Draws the iPhone app's icon and launch picture from the game's own icon, public/icon.svg. Nothing else is used.
//   node tools/ios-art.mjs         run it after public/icon.svg changes, then commit the pictures
// The icon is 1024 x 1024 with square corners and no transparency: iOS rounds the corners itself, and App Store Connect refuses an icon that has an alpha channel.
// The launch picture is the same mark, small, in the middle of the page's own dark background. iOS fills the screen with it and crops the sides, so only the middle is safe.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import sharp from 'sharp';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), ASSETS = path.join(ROOT, 'ios/App/App/Assets.xcassets');
const svg = fs.readFileSync(path.join(ROOT, 'public/icon.svg')), BACK = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/manifest.webmanifest'), 'utf8')).background_color;
if (!/^#[0-9a-f]{6}$/i.test(BACK)) throw new Error('public/manifest.webmanifest has no plain background_color: ' + BACK);
const RGB = [1, 3, 5].map(i => parseInt(BACK.slice(i, i + 2), 16));
/** The mark at one size on a square of the background colour. The icon's own rounded tile has that colour too, so its corners fill in and the tile cannot be seen. `middle` moves the drawing, not its tile, to the exact middle. */
async function square(side, markSide, middle = false) {
  const mark = await sharp(svg, { density: 72 * markSide / 64 }).resize(markSide, markSide).png().toBuffer(), edge = (side - markSide) / 2;
  async function draw(dx, dy) {
    const { data, info } = await sharp({ create: { width: side, height: side, channels: 3, background: BACK } }).composite([{ input: mark, left: edge - dx, top: edge - dy }]).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    // Where the tile's edge was blended in, rounding leaves the colour one step out. Put those back, so the background is one flat colour.
    let x0 = side, x1 = 0, y0 = side, y1 = 0;
    for (let i = 0; i < data.length; i += 3) if (Math.abs(data[i] - RGB[0]) < 3 && Math.abs(data[i + 1] - RGB[1]) < 3 && Math.abs(data[i + 2] - RGB[2]) < 3) data.set(RGB, i); else { const x = i / 3 % side, y = Math.floor(i / 3 / side); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return { data, info, dx: Math.round((x0 + x1 + 1 - side) / 2), dy: Math.round((y0 + y1 + 1 - side) / 2) };
  }
  let d = await draw(0, 0); if (middle && (d.dx || d.dy)) d = await draw(d.dx, d.dy);
  return sharp(d.data, { raw: d.info }).png({ compressionLevel: 9 }).toBuffer();
}
async function write(file, picture) {
  const m = await sharp(picture).metadata(); if (m.hasAlpha || m.channels !== 3 || m.width !== m.height) throw new Error(file + ' came out wrong');
  fs.writeFileSync(path.join(ASSETS, file), picture); console.log(`${file}: ${m.width} x ${m.height}, no transparency, ${Math.round(picture.length / 1024)} KB`);
}
await write('AppIcon.appiconset/AppIcon-512@2x.png', await square(1024, 1024));
// One picture under the three names the launch screen's image set lists (1x, 2x, 3x), as Capacitor's own template has it.
const launch = await square(2732, 640, true);
for (const name of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png']) await write('Splash.imageset/' + name, launch);
