# iOS implementation plan: ten milestones, one approval at a time

**We are at the end of Milestone 1.** Nothing native has been built. Milestone 2 starts when the owner approves the architecture.

## The brief in ten steps

| # | Milestone | Parts of the brief | Finished when | Owner's decision |
|---|---|---|---|---|
| 1 | Audit and architecture | 1, 2 | These four documents exist | **Approve or change them** |
| 2 | Proof of concept on a real iPhone | 2, 5 | One ride completes on the iPhone 16, with figures | Go, or change course |
| 3 | SwiftUI foundation | 3, 8 | Menu, loading, pause, settings, haptics, recovery and saves work | |
| 4 | Bundled and offline | 1, 3 | A clean install plays in aeroplane mode. Real names are gone | CC BY models: permission or replacement |
| 5 | iPhone and iPad play | 4, 5 | Layouts and quality settled by measurement on both | Orientation, frame rate target, Jolt by device |
| 6 | Commercial game and progression | 6, 9 | Profile, statistics, achievements, bikes and levels | Look and theme. Game Center |
| 7 | StoreKit 2 | 7 | Purchases pass in Apple's sandbox | **Products and prices, agreed in writing first** |
| 8 | Quality and performance | 10 | Test report with device figures | |
| 9 | Privacy and compliance | 11 | Checklist closed | Age rating, privacy policy |
| 10 | TestFlight and store package | 12 | A TestFlight build and a complete listing | **Final release. Never automatic** |

Each milestone ends with a report: what was done, which files changed, tests run, problems left and what comes next.

## Milestone 2: the smallest test worth doing

**Question: does the real game finish a ride inside WKWebView on the iPhone 16?** Everything else waits for that.

| Build | Leave out |
|---|---|
| One SwiftUI screen holding one WKWebView | Menus, saves, design |
| A file handler serving the game from the app | The website |
| A plain app build of the game, `npm run build:ios` | Zipped start, shared rides, voice |
| One haptic, on a snatch | All other haptics |
| A switch for Jolt | |
| A test panel: load time, frame rate, stops by the system | |
| Automatic reload if the web view is stopped | |

| Test on the iPhone 16 | Pass |
|---|---|
| Aeroplane mode, first launch | Reaches the title |
| One full five-minute ride | No stop by the system |
| Three rides in a row | No stop by the system |
| Lock the phone during a ride, then return | Paused and intact |
| Take a call during a ride | Sound returns |
| Close the app and open it | Best score is still there |
| The first two again with Jolt on | Recorded, whichever way it goes |

If it fails on memory, cut the loading peak and try again. If it fails twice, bring back a choice between a lighter city and a native renderer. The second would be close to a rewrite.

## What the owner needs for Milestone 2

A real iPhone can only run an unreleased app if Apple's signing allows it. There are two ways.

| Route | Needs | Suits |
|---|---|---|
| **A. TestFlight, built on GitHub's Mac** (recommended) | Apple Developer Program, 99 USD a year, and five settings in GitHub | No Mac. The membership is needed for the App Store anyway |
| B. A Mac with Xcode 26 and a free Apple Account | A Mac and a cable | Trying it before paying. A free install lasts only days |

The Swift code can be written, built and run in a simulator on GitHub's Mac without either. A simulator does not enforce a phone's memory limit, so it cannot pass Milestone 2.

## Commercial model: a starting point for discussion only

Nothing here is approved or built.

- Free to play, with every area and rule open to everybody.
- One optional purchase for looks: bikes, helmets and jackets. No advantage in play.
- No adverts in the first release. They would add tracking questions.
- Product identifiers are written down before any code.

## Rules for the work

- The browser game stays live and passes its checks at every step.
- One set of game rules serves both versions.
- Commits are small. No keys, certificates or passwords are committed.
- Claims use these words only: implemented, built, simulator tested, iPhone tested, iPad tested, TestFlight tested, submitted, approved.

## Decisions wanted now

1. Approve the SwiftUI and WKWebView architecture, which replaces the Capacitor wrapper.
2. Choose route A or B for the real iPhone.
3. Agree to ask the four model authors for permission while work goes on.
4. Agree that real company and shop names are left out of the app.
