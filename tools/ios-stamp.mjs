// Writes the bundle identifier, the version, the build number and the Apple team into the iPhone project, for one build.
//   node tools/ios-stamp.mjs <bundle identifier> <build number> <team ID>      the TestFlight workflow runs it before `npx cap sync ios`; do not commit what it changes
// The repository keeps a placeholder identifier (com.example...) and no team, so the real ones stay settings of whoever builds. The version is package.json's.
// Apple wants a build number that goes up with every upload of one version, so the workflow passes its run number (12), or the run and the attempt (12.2) when a run is tried again.
// It edits the project file as text, and only the app's own two build settings blocks, because a setting given on xcodebuild's command line would also land on every package the app is built from.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), PROJECT = path.join(ROOT, 'ios/App/App.xcodeproj/project.pbxproj'), EXPORT = path.join(ROOT, 'ios/ExportOptions.plist'), CONFIG = path.join(ROOT, 'capacitor.config.json');
const stop = why => { console.error(why); process.exit(1); };
const [id, build, team] = process.argv.slice(2);
if (!id || !build || !team) stop('Use: node tools/ios-stamp.mjs <bundle identifier> <build number> <team ID>');
if (id.length > 155 || !/^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/.test(id)) stop('The bundle identifier may hold only letters, digits, hyphens and full stops, with at least one full stop: for example com.yourname.londonphonesnatcher.');
if (/^com\.example(\.|$)/i.test(id)) stop('com.example... is the placeholder. Use the bundle identifier you registered with Apple.');
if (!/^[1-9][0-9]{0,8}(\.[1-9][0-9]{0,3})?$/.test(build)) stop('The build number must be a whole number above zero, such as 12, or two of them joined by a full stop, such as 12.2.');
if (!/^[A-Z0-9]{10}$/.test(team)) stop('The team ID is ten capital letters and digits. It is on the Membership details page of the Apple Developer account.');
const version = /^\d+\.\d+\.\d+/.exec(JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version)?.[0] ?? stop('package.json has no version like 1.2.3.');

let project = fs.readFileSync(PROJECT, 'utf8');
for (const [setting, value] of [['PRODUCT_BUNDLE_IDENTIFIER', id], ['MARKETING_VERSION', version], ['CURRENT_PROJECT_VERSION', build]]) {
  let found = 0; project = project.replace(new RegExp(`^(\\s*${setting} = )[^;\\n]*;$`, 'gm'), (line, start) => { found++; return `${start}"${value}";`; });
  if (found !== 2) stop(`${setting} should be in the project twice (Debug and Release) and is there ${found} times. The project has changed shape: read tools/ios-stamp.mjs against it.`);
}
let options = fs.readFileSync(EXPORT, 'utf8'), teams = 0; options = options.replace(/(<key>teamID<\/key>\s*<string>)[^<]*(<\/string>)/g, (all, start, end) => { teams++; return start + team + end; });
if (teams !== 1) stop('ios/ExportOptions.plist should have one teamID and has ' + teams + '.');
fs.writeFileSync(PROJECT, project); fs.writeFileSync(EXPORT, options);
// Capacitor copies this file into the app, so keep the identifier in it the same.
const config = JSON.parse(fs.readFileSync(CONFIG, 'utf8')); config.appId = id; fs.writeFileSync(CONFIG, JSON.stringify(config, null, 2) + '\n');
console.log(`Stamped ${config.appName} ${version} (${build}) as ${id}, for team ${team}.`);
