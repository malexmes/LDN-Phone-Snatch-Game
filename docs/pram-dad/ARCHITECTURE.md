# Pram Dad architecture: one set of rules, two homes and a strict memory budget

## 1. The rules know nothing about drawing

```
pram-dad/
  rules/      clock, baby, dad, pram, routes, trains, scoring, episodes, saves   (plain JavaScript, tested in Node)
  data/       stations, services, places, districts, episodes, words             (JSON, each with source and date)
  web/        3D districts, stride map, screens, sound                           (three.js)
ios/          SwiftUI app: menus, planner, bag, score, settings, haptics, saves, StoreKit later
docs/         design, decisions, licences
```

Every random choice comes from a saved seed, so a day can be replayed and a bug repeated. A test can play a thousand days in seconds and show whether the balance is fair.

## 2. London is a set of rooms, and trains are the doors

The browser closes a page that uses too much memory. Phones today must load a whole city file and throw most of it away. That is why loading peaks at about 980 MB when riding needs about 410 MB.

Pram Dad will do three things differently.

1. **Cut the map before it ships.** Each district is its own small file, made when the game is built. A phone never opens the whole city.
2. **Make districts smaller.** Dad walks at a fifth of the bike's speed. A district reaches about 200 m with 120 m of view beyond, against 340 m and 180 m now. That is about 38% of the area.
3. **Change district behind a train ride, a bus ride or a stride.** The old one is let go completely before the new one is fetched.

| Budget, measured in an emulated phone | Snatcher today | Pram Dad limit |
|---|---|---|
| Highest point while loading | About 980 MB | **500 MB** |
| While playing | About 410 MB | **300 MB** |
| Growth over ten district changes | Not measured | **Under 20 MB** |
| Download before the first day starts | About 31 MB for a ride | **15 MB** |
| Frames a second | Not measured on a device | 30 steady at least, 60 where the phone allows |

The limits are targets. They have not been reached yet. Apple publishes no figure for what a page may use.

### Preferred route to test first: one open London, drawn more simply

The owner wants free exploration. Separate districts would limit it. The prototype will therefore first try a lighter, picture-book London made from the same map, cut into tiles of about 250 m that arrive and leave as Dad walks. Simple building shapes need far less memory than today's detailed ones. If it stays inside the budget, London has no walls. If not, the districts above are the fallback.

## 3. "Never crash" is designed in, and then tested

No website can promise that a phone will never close it. What we can do is make that rare and harmless.

- Save after every action. Coming back returns to the same moment, with the baby in the same mood.
- Three quality levels. The first load picks one, and the game steps down by itself if frames drop or a load fails.
- If 3D will not start, the whole day can still be played on the stride map.
- No Jolt, no multiplayer and no live services.
- An automatic check on every change: load, change district ten times, measure and fail if over budget.
- Then real phones. An emulated phone does not enforce Apple's limit.

## 4. Transport is a small offline network

- **Stations** from NaPTAN. **Order of stations** from TfL's route feed.
- **Times** are simulated: a typical journey time between each pair and a typical wait. The screen says "Simulated times".
- **Walks between stations** come from the street network.
- **Trouble** is written for the game: late train, short train, lift out of order.
- **Fares** are a simple daily cost in the first version.
- **Real timetables** are left out until the licence has been read and accepted by the owner.

## 5. Every place carries its evidence

```json
{ "name": "Public toilet", "kind": "changing", "real": true,
  "stepFree": "unknown", "babyChange": "yes",
  "source": "Toilet Map", "licence": "CC BY 4.0", "checked": "2025-11-23" }
```

`yes`, `no` or `unknown`. Never a blank and never a guess. Invented places have `"real": false` and a mark on the map. Data under ODbL and data under CC BY stay in separate files, so that each keeps its own terms.

## 6. The iOS app is more than a window

| Native in SwiftUI | In the web view |
|---|---|
| Launch, menus, episodes, home station | 3D districts |
| Morning bag packing and the route planner | Stride map |
| End of day score, medals and statistics | Baby and pram |
| Settings, sound, accessibility | |
| Haptics, saves, pause on a phone call, purchases later | |

All files are inside the app and it works offline. The web view gets them through a private address, as set out in [IOS_ARCHITECTURE.md](../IOS_ARCHITECTURE.md). Nothing is downloaded that changes the game, as guideline 2.5.2 asks. A privacy policy is needed even though nothing is collected (5.1.1). The game is for adults, so it will not be placed in the Kids Category (1.3).

## 7. The sequence proves the risky things first

| Milestone | What it delivers | Moves on only when |
|---|---|---|
| 1 and 2 | These documents | You approve them |
| 3 | Browser prototype, then the same day in an iOS app | Three days in a row on a real iPhone |
| 4 | Full rules and all of Episode 1 | Players laugh, and finish |
| 5 | Every home station, trains, Tube and buses | No impossible day in a thousand simulated ones |
| 6 | More districts, St Pancras first. Episodes 2 and 3 | Budget holds in every district |
| 7 | Checked step-free data and pram routes | Every claim has a source and a date |
| 8 | Medals, statistics, saves. Episodes 4 to 6 | Saves survive an update |
| 9 | Monetisation, after a separate proposal | You approve the proposal |
| 10 to 12 | Performance, licences, TestFlight and store pages | You approve the release |
