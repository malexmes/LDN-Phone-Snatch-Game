# Pram Dad audit: the London we already have can carry the game, if we cut it into small districts

**Recommendation: go, starting with one small playable day in the browser.** Audit date: 28 December 2026.

This page answers the ten questions in the brief. The detail is in [DESIGN.md](DESIGN.md), [ARCHITECTURE.md](ARCHITECTURE.md), [PROTOTYPE.md](PROTOTYPE.md) and [ASSET_LICENSING.md](../ASSET_LICENSING.md).

| # | Question | Answer |
|---|---|---|
| 1 | What can be reused? | The city, the crowd, traffic, weather, sound and build tools. There is already a dad who pushes a pushchair |
| 2 | What is new? | The baby, the pram handling, trains and stations, interiors, the day and its rules, the episodes and the native app |
| 3 | Which engine? | Keep three.js. The game must run in mobile browsers, and that decides it |
| 4 | How is London shown? | As small 3D districts, joined by train rides and a street map you stride across |
| 5 | How does transport work? | An offline network with simulated, labelled times. No live service |
| 6 | How does the baby work? | Eight needs with rates set by age, plus events that always have a cause |
| 7 | What can we use? | OpenStreetMap, NaPTAN, TfL open data, the Toilet Map, CC0 pictures and our own models |
| 8 | Smallest prototype? | One day, one baby, one district: Blackfriars and the South Bank |
| 9 | Biggest risks? | Browser memory, unverified step-free data, and Apple's rule against repackaged websites |
| 10 | What order? | Prove stability first, then the baby, then trains, then more of London |

## 1. About half of the foundation exists

| Part | State | Use in Pram Dad |
|---|---|---|
| Streets, buildings, ground and trees of central, east and north-west London | Working | Reuse, cut into districts |
| 241 London models, all original or CC0 on this branch | Working | Reuse |
| Crowd of 26 people with walking, sitting, talking and phone poses | Working | Reuse |
| `dad` and `mum` in the cast, a `push` arm pose and a pushchair model | Working | The starting point for Pram Dad himself |
| Traffic, signals, buses | Working | Scenery |
| Weather, time of day, synthesised sound and music | Working | Reuse, with new music |
| Phone build with smaller pictures and fewer people | Working. The owner completed a ride on an iPhone 16 | The base for the memory budget |
| Bike, police, fights and the phone-snatching rules | Working | Not used |
| Jolt physics | Working on computers, off on phones | Not needed. It reserves 128 MB as it starts |

Phone thieves stay as a light hazard: keep your phone in your pocket when one is near. The old game's rules are not reused for this.

## 2. The heart of the game has to be written

- The baby: model, faces, clothes, needs and behaviour at six ages.
- The pram: handling, kerbs, steps, brakes and three kinds of pram.
- Trains, platforms and station halls. The present map has entrances only.
- A cafe interior and a changing room, reused everywhere with small variations.
- Route choice, the clock, the 10 km, scoring, episodes and saves.
- The native iOS app. Nothing on the `ios-wrapper` branch has ever been built.

## 3. Mobile browsers settle the engine question

| Option | For | Against | Verdict |
|---|---|---|---|
| **three.js, in the browser and in a native app** | Runs in both homes from one codebase. All of London already works in it | Browser memory is tight. Not native rendering | **Recommended** |
| Godot | Free (MIT). Strong native iOS app | Browser version is heavy on phones. London would have to be rebuilt or exported | Fallback for the app only |
| Unity | Mature tools and staff | Browser version is heavy on phones. Paid above a revenue limit. London rebuilt | No |
| Native Swift (RealityKit or Metal) | Best on iPhone | No browser and no Android. Everything rebuilt | No |

The views on Godot and Unity in phone browsers are from general knowledge, not from a test here.

**The gate:** if the prototype cannot play three days in a row on a real iPhone, we stop and discuss the fallback. The rules and data are written without any drawing code so that they would survive the move. The London models can be exported.

## 4. The existing map misses four of the sixteen places in the brief

| In the map now | Not in the map |
|---|---|
| Trafalgar Square, Covent Garden, Leicester Square, Soho, South Bank, London Bridge, Borough Market, St James's Park, Westminster, British Museum, Tower Bridge, most of Regent's Park | **King's Cross, St Pancras, Greenwich** and most of **Hyde Park** |

Blackfriars, City Thameslink and Farringdon stations are inside it. So the first version can bring Pram Dad in at Blackfriars and add St Pancras as the first map extension.

## 5. The open data is good enough to play with, and too thin to promise with

Counted on 28 December 2026 inside latitude 51.485 to 51.560 and longitude -0.205 to -0.020.

| What | Found | What it means |
|---|---|---|
| Public toilets, Toilet Map, active | 535 | Enough |
| ... baby changing: yes / no / not known | 219 / 179 / 137 | Real facilities can drive the game |
| ... checked by somebody since the start of 2025 | 215 | Show the date of the check |
| Cafes in OpenStreetMap | 2,764 | |
| Cafes, restaurants and pubs in OpenStreetMap marked with a changing table | 55 | Too few. Cafes in the game will be invented ones |
| Flights of steps | 4,082 | Pram obstacles are real |
| Crossings / mapped kerbs | 16,560 / 17,256 | Good |
| Ways with setts or cobbles | 1,710 | Good |
| Footways with a recorded width | 135 | Narrow pavements must be measured from our own map |

**Step-free access is the weak point.** TfL's public feed says West Hampstead Thameslink has no lifts, while train companies' station pages describe step-free access to every platform. The operator's own pages could not be read from here. Until each station is checked by hand, the game will say "unknown".

## 6. Thirteen stations are offered as home

From the TfL feed of the route, in order: St Albans City, Radlett, Elstree & Borehamwood, Mill Hill Broadway, Hendon, Brent Cross West, Cricklewood, West Hampstead Thameslink, Kentish Town, St Pancras International, Farringdon, City Thameslink and London Blackfriars.

The last four are in central London. Living at Blackfriars makes the train ride very short, so I suggest the first nine as homes and the last four as places to arrive.

## 7. Eight risks matter most

| Risk | Likelihood | Response |
|---|---|---|
| A phone browser closes the page for lack of memory | High without change | Small districts, a hard memory budget, save after every action, tests on real phones |
| 10 km becomes a chore | High | Most of it is a stride across the map at speed. 3D walking is for the good parts |
| Apple calls it a repackaged website (guideline 4.2) | Medium | Native menus, planner, haptics, saves and settings. Everything bundled and offline |
| Wrong accessibility information upsets real people | Medium | Dated sources, "unknown" as a real answer, and a notice that this is a game and not a travel guide |
| Railway or landmark trademarks | Medium | Station names as plain facts, own liveries, no logos. Keep "Thameslink" out of the App Store title and keywords. A solicitor should check before launch |
| The code is public and MIT licensed | Certain today | Anybody may copy or sell it. See the decision below |
| Android phones vary widely | Medium | Three quality levels chosen on loading. No Android phone has been tested yet |
| Too much game for one release | High | Release episodes one at a time |

## 8. Four decisions are yours

| Decision | My recommendation |
|---|---|
| Build the prototype in [PROTOTYPE.md](PROTOTYPE.md)? | Yes |
| Where should Pram Dad live? | A new private repository. The present one is public under MIT, so new art and writing put there could be sold by anybody |
| What does the browser version include? | Episode 1, free. The app holds all of it. A full proposal follows later |
| Which phones do we promise? | iPhone 12 and later, and Android phones with 6 GB of memory. To be confirmed by testing |

## What has not been done

No Pram Dad code has been written. Nothing has been tested on a physical phone for this audit. The name was searched for on the open web and no game called Pram Dad was found, but the App Store and the UK trade mark register were not checked.

Sources: [Toilet Map dataset](https://www.toiletmap.org.uk/dataset), [TfL transport data terms](https://tfl.gov.uk/corporate/terms-and-conditions/transport-data-service), [NaPTAN](https://naptan.api.dft.gov.uk/), [Apple review guidelines](https://developer.apple.com/app-store/review/guidelines/), [WebKit bug 300782](https://bugs.webkit.org/show_bug.cgi?id=300782), [West Hampstead station page](https://www.lumo.co.uk/where-we-go/station-information/west-hampstead-thameslink), OpenStreetMap by way of Overpass.
