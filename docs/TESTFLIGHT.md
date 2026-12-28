# The iPhone app and TestFlight

London Phone Snatcher can be sent to TestFlight, Apple's service for trying an app before it is in the App Store. The app is the built website inside a web view, wrapped with Capacitor 8. A GitHub Actions workflow builds it on one of GitHub's Macs, signs it and uploads it. You need no Mac.

**None of this has run on a Mac or against an Apple account yet.** It was written and checked on Linux, where Xcode does not exist. The first real run is the test. [What has not been verified](#what-has-not-been-verified) lists the doubts. [If a run fails](#if-a-run-fails) says what to do.

Facts about Apple and GitHub below were read from their own help pages on 28 December 2026. Menu names may have moved since.

## What you need

| What | Cost | Note |
|---|---|---|
| An Apple Account with two-factor authentication | Free | In your legal name |
| Apple Developer Program membership | 99 USD a year. Apple shows the local price when you join | TestFlight is only for members |
| An iPhone or iPad with the TestFlight app | Free | To try the build |
| This repository on GitHub | Free while the repository is public | GitHub's standard Macs cost nothing for public repositories |

## The steps, in order

Each step needs the one before it. Steps 1 to 5 are at Apple, 6 to 8 at GitHub, 9 and 10 at Apple again.

### 1. Join the Apple Developer Program

1. Go to <https://developer.apple.com/programs/enroll/>, or use the Apple Developer app on an iPhone or iPad.
2. Choose to join as an individual or as an organisation.
3. Pay, then wait for Apple to confirm the membership. Apple checks who you are and gives no fixed time for it.

| | Individual | Organisation |
|---|---|---|
| Apple asks for | Your legal name, address and phone number | The same, plus a legal entity with a D-U-N-S number, a public website and your authority to sign for it |
| Seller name on the App Store | Your personal legal name | The organisation's legal name |

The person who joins is the **Account Holder**. Some steps below are theirs alone.

### 2. Accept the agreements and note the Team ID

1. Sign in at <https://appstoreconnect.apple.com>. Open **Business** and accept any agreement that waits there. Apple lets nobody add an app until the Account Holder has signed the latest one.
2. Sign in at <https://developer.apple.com/account>. If a banner asks you to review an updated agreement, accept it. Open **Membership details** and copy the **Team ID**. It is ten capital letters and digits.

### 3. Register the bundle ID

The bundle ID names the app for good. Choose one in reverse-domain form, such as `com.yourname.londonphonesnatcher`. It may hold only letters, digits, hyphens and full stops. Do not use `com.example...`: that is the placeholder in this repository and the workflow refuses it.

1. At <https://developer.apple.com/account>, open **Certificates, Identifiers & Profiles**, then **Identifiers**.
2. Click the add button (+). Choose **App IDs**, then **Continue**. Choose **App**, then **Continue**.
3. Enter a description, such as London Phone Snatcher.
4. Choose **Explicit** and enter the bundle ID.
5. Tick no capabilities. The app needs none.
6. Click **Continue**, then **Register**.

### 4. Create the app in App Store Connect

Apple must know the app before a build can be uploaded.

1. At <https://appstoreconnect.apple.com>, open **Apps**. Click the add button (+), then **New App**.
2. Fill in the dialog as below, then click **Create**.

| Field | Enter |
|---|---|
| Platforms | iOS |
| Name | London Phone Snatcher. If Apple says the name is taken, choose another: this is the App Store name and need not match the name under the icon |
| Primary Language | English (U.K.) |
| Bundle ID | The one from step 3 |
| SKU | Any short label of your own, such as `londonphonesnatcher`. Nobody else sees it |
| User Access | Full Access |

### 5. Create the API key

The workflow signs in to Apple with an App Store Connect API key, not with your password.

1. In App Store Connect, open **Users and Access**, then **Integrations**. **App Store Connect API** is selected.
2. The first time, the Account Holder must click **Request Access** and accept the terms. Apple says it reviews such requests.
3. Open **Team Keys**. Click **Generate API Key**, or the add button (+) if a key exists already.
4. Name it, for example `GitHub TestFlight`. Under **Access** choose **Admin**. Click **Generate**.
5. Click **Download API Key**. You get a file named `AuthKey_XXXXXXXXXX.p8`. Apple lets you download it once and keeps no copy.
6. Copy the **Key ID** from the key's row and the **Issuer ID** shown on the same page.

It must be a team key with the Admin role, for two reasons. Apple's documentation says individual keys cannot use the provisioning part of the API, which signing needs. And Apple's release notes for Xcode 13 say cloud signing certificates are open only to the Admin role, unless other users are given access. Developers report that keys with a lesser role fail with "Cloud signing permission error". That last part is their experience, not Apple's documentation.

### 6. Add the five settings to GitHub

In the repository, open **Settings**, **Secrets and variables**, **Actions**.

On the **Variables** tab, click **New repository variable** twice:

| Name | Value |
|---|---|
| `APPLE_TEAM_ID` | The Team ID from step 2 |
| `IOS_BUNDLE_ID` | The bundle ID from step 3 |

On the **Secrets** tab, click **New repository secret** three times:

| Name | Value |
|---|---|
| `APP_STORE_CONNECT_API_KEY_ID` | The Key ID from step 5 |
| `APP_STORE_CONNECT_API_ISSUER_ID` | The Issuer ID from step 5 |
| `APP_STORE_CONNECT_API_KEY_P8_BASE64` | The `.p8` file, encoded as base64. See below |

To encode the key file, run one of these where the file is. Each puts one long line of letters and digits on the clipboard or the screen. Paste that as the secret.

| Computer | Command |
|---|---|
| Windows, in PowerShell | `[Convert]::ToBase64String([IO.File]::ReadAllBytes("$HOME\Downloads\AuthKey_XXXXXXXXXX.p8")) \| Set-Clipboard` |
| Mac | `base64 -i AuthKey_XXXXXXXXXX.p8 \| pbcopy` |
| Linux | `base64 -w0 AuthKey_XXXXXXXXXX.p8` |

If you cannot run a command, open the `.p8` file in a plain text editor and paste all of it as the secret, from `-----BEGIN PRIVATE KEY-----` to `-----END PRIVATE KEY-----`. The workflow takes that form too. Never paste the key into a website that offers to encode it.

Then keep the `.p8` file in a password manager, or delete it. Do not put it in the repository.

### 7. Put the workflow on the main branch

GitHub shows the **Run workflow** button only for a workflow that is on the default branch, `main`. Merge the branch that holds this work first.

### 8. Run the workflow

1. Open the repository's **Actions** tab.
2. Choose **Send the iPhone app to TestFlight** on the left.
3. Click **Run workflow**, leave the branch as `main` and click **Run workflow**.

The run builds `main` as it stands at that moment. It first checks the five settings. If one is missing or has the wrong shape, it stops at that first step and names it at the top of the run's page. Otherwise it builds the site, builds the app, signs it and uploads it. How long that takes has not been measured.

### 9. Wait for Apple to check the build

In App Store Connect, open **Apps**, the app, then the **TestFlight** tab. The build appears there once Apple has processed it. If Apple finds a fault, it emails the Account Holder instead. The message names an error such as `ITMS-90035`: look it up in [If a run fails](#if-a-run-fails).

### 10. Add testers

Start with internal testing. It needs no review, and you are a user of your own team already.

1. On the **TestFlight** tab, click the add button (+) next to **Internal Testing**. Name the group and click **Create**. Tick **Enable automatic distribution** if later builds should reach the group by themselves.
2. Open the group and click **Invite Testers**. Tick yourself and anybody else, then click **Add**.
3. If no build shows for the group, click **Add Builds** and choose it.
4. On the iPhone, install **TestFlight** from the App Store and sign in with the invited Apple Account. Open the invitation email, or TestFlight itself, and install the app.

To invite somebody who is not in your team as an internal tester, first add them under **Users and Access**, **People**. For people outside the team, use external testing.

## Internal and external testing

| | Internal | External |
|---|---|---|
| Who | People in your App Store Connect team | Anybody you invite |
| How many | Up to 100 | Up to 10,000 |
| Apple's review | None | TestFlight App Review must approve the first build of each version. Later builds of that version may not need a full review |
| How they are invited | By the email of their App Store Connect user | By email, or by a public link that anybody who has it can use |
| What you must give first | Nothing | An internal group, then test information: what to test, a feedback email and contact details |
| How long a build can be tested | 90 days | 90 days |

For external testing, click the add button (+) next to **External Testing**, name the group, then **Add Builds**, describe what to test and click **Submit Review**. Apple takes up to six builds in 24 hours for review. The feedback email is shown to testers, so choose one you are content to publish.

## What the workflow does

`.github/workflows/testflight.yml` runs only when started by hand, never on a push. It changes nothing in the repository.

| Step | What happens | Given the secrets |
|---|---|---|
| Check the five settings | Stops with the name of any that is missing or misshapen | Yes, to check them. Nothing is written |
| Check Xcode | Stops if the Mac has an Xcode older than 26 | No |
| `npm ci`, `npm run build` | Builds the site into `dist/`, as the other workflows do | No |
| Stamp | `tools/ios-stamp.mjs` writes the bundle ID, the version, the build number and the team into the project | No |
| `npx cap sync ios` | Copies `dist/` into the app | No |
| Fetch and archive | `xcodebuild` fetches Capacitor's libraries and archives the app, unsigned | No |
| Sign and upload | `xcodebuild -exportArchive` signs with the team's cloud-managed distribution certificate and uploads | Yes |
| Clean up | Removes the key file, whatever happened | No |

The version is `version` in `package.json`. The build number is the workflow's run number, so build 12 came from run 12. If run 12 is started again with **Re-run jobs**, that attempt is build 12.2, because Apple refuses a number it has seen.

## If a run fails

Open the run in the **Actions** tab. The failed step is marked, and its log ends with the error.

| Where | What it says | Likely cause | What to do |
|---|---|---|---|
| Check the five settings | Names a variable or secret | It is missing, or has spaces or the wrong value | Correct it under Settings, then run again |
| `npm ci`, `npm run build` | A build error | The game itself does not build | The CI workflow shows the same fault. Mend the code |
| Fetch Capacitor's iPhone libraries | Cannot fetch or resolve a package | A network fault | Run again |
| Archive the app | `does not contain a scheme named "App"` | `xcodebuild` did not make the scheme by itself | A developer must add a shared scheme to `ios/App/App.xcodeproj` |
| Sign and upload | `Cloud signing permission error`, or no signing certificate found | The key is not a team key with the Admin role, or an agreement waits in step 2 | Make a new key as in step 5, or accept the agreement |
| Sign and upload | No profiles found, or the bundle ID is not available | `IOS_BUNDLE_ID` differs from the registered bundle ID, or another team owns it | Make step 3 and the variable agree |
| Sign and upload | `No suitable application records were found` | No app record uses this bundle ID | Do step 4 |
| Sign and upload | The bundle version must be higher, or was used before | This build number was uploaded already | Start a new run. If the workflow file was renamed, raise `version` in `package.json`: numbers restart at 1 |
| Sign and upload | Authentication failed, or 401 | The Key ID, Issuer ID and key do not belong together, or the key was revoked | Save the three secrets again |
| Email from Apple | `ITMS-90035` invalid signature, or a missing entitlement | Signing at export did not cover everything | Sign at archive instead, as below |
| In the app | A dark screen, or "London could not load" | The game fails in the iPhone's web view | Try the same build in Safari and in Chrome on the iPhone. Chrome there uses the same web view as the app |

**Signing at archive instead.** This is the fallback if signing at export fails. In the archive step, remove `CODE_SIGNING_ALLOWED=NO`, add `-allowProvisioningUpdates`, the three `-authenticationKey...` options and `DEVELOPMENT_TEAM="$APPLE_TEAM_ID"`, and give the step the key as the upload step has it. By developers' reports Xcode then wants a development profile, which needs one device registered under **Certificates, Identifiers & Profiles**, **Devices**, and it makes a new development certificate on every run.

## What has not been verified

No Mac and no Apple account were available. These points rest on reading documentation and source code, not on a run.

| Not verified | Why it is expected to work | If it does not |
|---|---|---|
| Xcode 26 builds the project | It is Capacitor 8.7.2's own project. Only two Info.plist keys and the pictures were changed | Read the archive step's log |
| `xcodebuild` finds the scheme `App` | The project has no scheme file. Capacitor's own build command relies on the same | See the table above |
| Signing at export of an unsigned archive, with its two embedded frameworks | Others report it working for apps with embedded frameworks | Sign at archive instead |
| A team key with the Admin role is enough | Apple's Xcode 13 notes and developers' reports | Check the role and the agreements |
| Upload by `xcodebuild` with only the API key | Third-party guides show it. Apple's manual says the export can upload | Set `destination` to `export` in `ios/ExportOptions.plist` and add a step that uploads the `.ipa` with `xcrun altool` |
| App Store Connect accepts the build | The icon is 1024 x 1024 with no transparency. Capacitor ships its own privacy manifests | Apple's email names the fault |
| The game runs inside the app | See the next section | Mend the game for the iPhone's web view |
| Full screen, hidden status bar, rotation and sound on a real iPhone | Set as Capacitor's source code reads them | Adjust `capacitor.config.json` or `Info.plist` |
| The workflow's shell steps on a Mac | Written for the Mac's old `bash` and its tools. Run only on Linux, with stand-ins for `xcodebuild` and `plutil` | Read the failing step's log |
| The PowerShell and Mac commands in step 6 | Standard commands, not run here | Paste the file's text instead |
| Capacitor 8 with Xcode 27 | Not looked into | Move to Capacitor 9 |
| The menu paths in the steps above | Read from Apple's and GitHub's help pages, not clicked through | Follow what the page shows |

What was checked, on Linux: the site still builds and passes the repository's own checks with Capacitor installed. `npx cap add ios` and `npx cap sync ios` run under Node 22. Both property lists parse. The workflow passes `actionlint` with `shellcheck`. Its shell steps were run with stand-ins for Apple's tools. The settings check was given 33 combinations of settings and named the right ones each time. No secret appeared in any output.

### The game inside the app

The app's page is `capacitor://localhost/`, served from files inside the app. Capacitor's iPhone source code was read to see how that differs from a web server.

| Question | Answer from the source code |
|---|---|
| Are `.z` and `.gz` files served? | Yes. Any file in the app is served, as plain bytes with no `Content-Encoding`. The game unzips them itself, so that is what it expects |
| Is `.wasm` served with the right type? | It would be, but it does not matter. The build ships no `.wasm` file: the game unzips the physics engine and compiles it from bytes |
| Do 73 MB of files cause trouble? | Not by reading. There are 193 files and the largest is 5.6 MB. Each is read whole when asked for |
| What if the web view runs out of memory? | iOS ends its process and Capacitor reloads the page. A game that always runs out would loop on its loading screen |
| What if the game asks for a file that is not there? | The request fails outright, where a web server would answer 404. The game's loaders treat both as a failure |
| Where do the links in the credits open? | In the iPhone's browser. Capacitor hands iOS any link that opens a new window, and the game stays as it was |

Not settled by reading: whether the game's start works under `capacitor://`. It fetches the zipped code, points an import map at a blob address and starts module workers. All of that is the web engine's work, and the engine is the one in Safari. It should behave as in Safari 16.4 or later, but that is an inference.

The app's web view is also the one Chrome on iPhone uses. Expect a build that does not load in Chrome on an iPhone to fail in the app too.

## How the app is set up

| Behaviour | Where it is set |
|---|---|
| The page fills the screen, under the notch | `ios.contentInset: never` in `capacitor.config.json`. The page's own safe-area insets do the rest |
| Status bar hidden | `UIStatusBarHidden` in `Info.plist` and `plugins.SystemBars.hidden` in `capacitor.config.json`. Capacitor 8 needs both |
| Portrait and landscape | `UISupportedInterfaceOrientations` in `Info.plist` |
| No bounce, no scroll of the whole page | Capacitor turns bounce off. `ios.scrollEnabled: false` stops the rest. Panels still scroll inside |
| No zoom | `zoomEnabled: false` |
| Sound | Capacitor lets media play without a tap. Whether the silent switch mutes the game is the game's own choice, as in Safari |
| No white flash at launch | `backgroundColor` and the launch picture share the loading screen's colour |
| No export compliance question | `ITSAppUsesNonExemptEncryption` is false in `Info.plist`. The app uses only the encryption iOS provides |

| File | Role |
|---|---|
| `capacitor.config.json` | The app's name, the placeholder ID, the web folder and the settings above |
| `ios/` | The Xcode project, as Capacitor 8 makes it, with Swift packages |
| `ios/App/App/Assets.xcassets` | The icon and the launch picture. `tools/ios-art.mjs` draws them from `public/icon.svg` |
| `ios/ExportOptions.plist` | How the archive is signed and where it is sent |
| `tools/ios-stamp.mjs` | Writes the bundle ID, version, build number and team into the project for one build |
| `.github/workflows/testflight.yml` | The workflow |

## Decisions and their reasons

**Capacitor 8, not 9.** Capacitor 9 is the current major version. It came out on 30 November 2026 and needs Node 24 and Xcode 27. This project is fixed to Node 22, and Capacitor 9's command refuses to start on it. Capacitor 8.7.2 runs on Node 22, needs Xcode 26 and is maintained until 30 May 2027. To move up later: Node 24 everywhere, `runs-on: xcode-27` in the workflow, then `npx cap migrate`.

**The `ios/` folder is committed.** That is Capacitor's usual practice. The project can then be read, reviewed and changed like any other file, and the icon and `Info.plist` changes live in it. The workflow only copies the site in. The copy of the site, `ios/App/App/public`, is not committed.

**The archive is unsigned and signing happens at export.** Signing at archive wants a development certificate and a registered test device. A new account has neither. Signing at export uses the certificate Apple keeps for the team, so nothing is stored and nothing new is made at Apple on each run.

**Xcode uploads the build, not `altool`.** One tool then signs and sends. Reports of `altool` in 2026 are mixed.

**The real bundle ID and team are settings.** The repository holds `com.example.londonphonesnatcher` and no team. `tools/ios-stamp.mjs` writes the real ones into the checkout on the build machine, and that is never committed.

**The app installs on iOS 15 or later.** That is Capacitor 8's default and it was left alone. The game's start page needs features that came with iOS 16.4 and says so on older systems. Raising `IPHONEOS_DEPLOYMENT_TARGET` in the project to 16.4 would stop older iPhones installing a build they cannot run. That is a choice for whoever decides which phones the game supports.

## Dates to keep

| When | What | Do |
|---|---|---|
| April 2027 | Apple will take only uploads built with the iOS 27 SDK, so Xcode 27. Apple names the month, not the day | Change `runs-on` to `xcode-27`. Capacitor 8 has not been tried with Xcode 27 |
| 30 May 2027 | Capacitor 8 leaves maintenance | Move to Capacitor 9, with Node 24 |
| Every 90 days | A TestFlight build stops working for testers | Run the workflow again |
| Each year | The Apple Developer Program membership ends | Renew it |

## Keeping the key safe

The key has the Admin role, so it can do most things in the Apple account. Treat it like the account's password.

- Keep it only in the GitHub secret and a password manager. `.gitignore` refuses `*.p8` files.
- Anybody who can push to this repository can run a workflow that reads its secrets. Keep that group small. Pull requests from forks are not given secrets.
- The workflow gives the secrets to two steps only. The steps that run code from npm are not given them.
- The logs of a public repository are public. They show the Team ID and the bundle ID, which are not secret. GitHub hides the secrets' values, and the workflow never prints the decoded key.
- To withdraw the key: **Users and Access**, **Integrations**, **Team Keys**, **Edit**, tick the key, **Revoke Key**. Then make a new one and save the three secrets again.

## Looking after it

| When | Do |
|---|---|
| The game's icon changes | `node tools/ios-art.mjs`, then commit the pictures |
| A new version of the game | Change `version` in `package.json` |
| Capacitor is updated, or a plugin is added | `npx cap sync ios`, then commit what changed under `ios/` |
| The shared London and its voice chat are turned on in the app | Add `NSMicrophoneUsageDescription` to `Info.plist`. Without it iOS does not let the app use the microphone. Give the world's address in full, and make the invitation link point at the website: inside the app the page's own address is `capacitor://localhost` |
| You have a Mac | `npm run build`, `npx cap sync ios`, then open `ios/App/App.xcodeproj` in Xcode 26 |

Two things to know. The name under the icon is London Phone Snatcher, which iOS shortens to fit. It is `CFBundleDisplayName` in `Info.plist`. And the Capacitor command, run by hand in a terminal, sends usage figures to its makers unless you first run `npx cap telemetry off`. It sends none from the workflow.
