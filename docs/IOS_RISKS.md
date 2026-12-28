# iOS risks: two could stop the release, and both can be dealt with

**The largest risks are asset licences and Apple's view of the theme.** Memory is the largest technical risk. This is an engineering reading of the rules, not legal advice.

## Ranked

| # | Risk | Chance | Harm | What to do | When |
|---|---|---|---|---|---|
| 1 | 24 scanned models by four authors are under CC BY 4.0, which forbids copy protection. App Store apps carry it | Medium | Could force removal | Get written permission or replace them | Before TestFlight goes public |
| 2 | Apple finds the theme objectionable | Medium | Rejection | Keep it plainly fictional and comic. Prepare review notes | Milestones 6 and 9 |
| 3 | The system stops the web view for memory | Medium | Crash, and rejection under 2.1 | Lower the loading peak, recover natively, measure on devices | Milestone 2 onwards |
| 4 | Real company and shop names appear in the city | High if left | Complaint or rejection | Leave them out of the app build | Milestone 4 |
| 5 | Workers or modules fail from a custom scheme | Low to medium | Delay | App build without them | Milestone 2 |
| 6 | Apple sees a website in a wrapper | Low once native | Rejection under 4.2 | Native screens, haptics, offline play, progress | Milestones 3 to 6 |
| 7 | Sound stays silent after a call | Medium | Poor reviews | Restart sound on return | Milestone 3 |
| 8 | Heat and battery drain | Unknown | Poor reviews | Measure for 20 minutes. Cap at 30 when hot | Milestone 8 |
| 9 | No Mac or Apple membership to hand | Known | Blocks device tests | See the implementation plan | Now |

## Licences: most assets are clear and four authors need an answer

| Asset | Licence | In a paid or free app |
|---|---|---|
| Boris Bikes code, three.js, Jolt, meshoptimizer | MIT | Yes, with their notices |
| Fonts: Cabin and Archivo Narrow | SIL OFL 1.1 | Yes, with the licence |
| Photographs of skies, surfaces and shop windows | CC0 | Yes |
| Music and sound effects | Made by the game's code | Yes |
| Falling and rising movements | CMU motion capture | Allowed in products that are sold. The data itself may not be resold |
| Map data | ODbL 1.0 | Yes, with the notice shown and an unprotected copy as easy to get. This public repository can be that copy. Link to it in the app |
| Dock positions | TfL Open Data | Yes, with the credit. Check the current terms |
| **24 scanned models** | **CC BY 4.0** | **Unsettled** |

The CC BY text says a user may not "apply any Effective Technological Measures to, the Licensed Material if doing so restricts exercise of the Licensed Rights". Creative Commons' own FAQ answers "No" to using such measures. Some developers argue that bundled files are not themselves locked. That argument is untested here.

| Author, as credited | Models | What they are |
|---|---|---|
| artfletch | 19 | Landmarks and street pieces such as Wellington Arch and Temple Bar |
| Daniel Zhabotinsky | 3 | British van, compact car and saloon |
| Comrade1280 | 1 pack | Hatchback, saloon, SUV and the police car |
| JackMGlauser | 1 | Lion at Nelson's Column |

**Recommendation:** ask all four in writing. Build so that the app can ship without any of them. Replace the cars first, as they are seen most.

## Names and likenesses to take out of the app

| Where | What | Action |
|---|---|---|
| `src/startups.js` | 21 real companies on boards and flags, among them Google, Monzo, Deliveroo, OpenAI and Anthropic. | Leave out of the app |
| `src/shops.js` | Panzer's and Natural Natural | Leave out, or get permission |
| `src/models/bobby.js` | A constable whose note names the Metropolitan Police as history. No badge copied by name was found | Drop the note and use an invented force |
| `src/models/tube_entrance.js` | The word UNDERGROUND on a blue sign. No roundel | Keep plain, or change the colour |
| App name | "London Phone Snatcher" and "LDN Phone Snatch" are both under 30 characters | Search the App Store and the trade mark register before settling |

## Apple's rules, read on 28 December 2026

| Rule | What it asks | State |
|---|---|---|
| 1.1 | Nothing "offensive, insensitive, upsetting" | Main risk. Phone theft hurts real people in London |
| 1.1.2 | No realistic violence. Enemies may not be a real body | Slapstick only. Use an invented police force |
| 1.4.5 | No urging people to risk harm with their devices | Add a safety line. Never suggest playing while riding |
| 1.5 | An easy way to contact the developer | Needed |
| 2.1 | Complete, and does not crash | Device testing |
| 2.3.6 | Honest age rating answers | Owner to answer |
| 2.5.2 | Self-contained. No downloaded code that adds features | Met by design |
| 2.5.19 | No hidden or undocumented features | Remove `?ride`, debug switches and hidden extras from the app build |
| 4.1 | Not a copy, and no use of another's brand | Original art, rules and words. Keep the credit |
| 4.2 | More than a repackaged website | Native work in milestones 3 to 6 |
| 5.1.1 | Privacy policy in the listing and in the app | Needed, even with nothing collected |
| 5.2 | Only content you made or may use | See licences |
| Upload | Xcode 26 or later with the iOS 26 SDK | GitHub's `macos-26` machine |
| Privacy manifest | Reasons for certain system calls, such as UserDefaults | Needed, or the upload is refused |

Rule text: [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) and [upcoming requirements](https://developer.apple.com/news/upcoming-requirements/). The sub-rules of 5.2 were not read in full. Read them again before submission, as the rules change.

## How to present the theme

- Say it is fiction and satire on first launch and in the listing. The game already says so in its credits.
- Consider making the hero less of a winner: always caught in the end, or a story about getting phones back. That would lower the risk more than any wording. It changes the game, so it is the owner's choice.
- Give no real method. Keep cartoon markers, huge prices and comic owners.
- Never use real theft in screenshots, keywords or adverts.
- Pensioners, children and parents are never fought. Consider leaving children out as targets in the app.
