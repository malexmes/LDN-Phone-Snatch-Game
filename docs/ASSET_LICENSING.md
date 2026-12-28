# Asset register: every source allows commercial use without asking anybody

Checked on 28 December 2026. This is a working register, not legal advice. **Allowed** means the published licence permits commercial use, changes and redistribution. Conditions still apply.

## In use or proposed

| Asset | Source and creator | Licence | Commercial | Credit needed | Share-alike | State |
|---|---|---|---|---|---|---|
| City engine, streets code, people system, traffic | [Boris Bikes](https://github.com/terminum-labs/boris-bikes), altantutar, Terminum Labs and contributors | MIT | Allowed | Keep the notice | No | In use |
| Game code, music, sound effects and new models in this repository | Andrew Jude Rajanathan | MIT today | Allowed | Keep the notice | No | In use |
| Streets, buildings, paths, steps, kerbs, crossings | [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) | ODbL 1.0 | Allowed | "© OpenStreetMap contributors", with a link | **Yes, for the database** | In use |
| Some building heights | [Overture Maps](https://docs.overturemaps.org/attribution/) | ODbL 1.0 for the buildings theme | Allowed | Yes | Yes | In use |
| Baby changing and toilets | [Toilet Map](https://www.toiletmap.org.uk/dataset), Public Convenience Ltd | CC BY 4.0 | Allowed | "Contains data from the Toilet Map", year and licence | No | Proposed. See doubt 1 |
| Station names and positions | [NaPTAN](https://naptan.api.dft.gov.uk/), Department for Transport | OGL 3.0 | Allowed | Yes | No | Proposed. Licence confirmed on [data.gov.uk](https://www.data.gov.uk/dataset/ff93ffc1-6656-47d8-9155-85ea0b8f2251/naptan) |
| Tube network, order of stations, lifts | [TfL open data](https://tfl.gov.uk/corporate/terms-and-conditions/transport-data-service) | Based on OGL 2.0, with TfL's changes | Allowed | "Powered by TfL Open Data" | No | Docks in use. Rest proposed. See doubt 2 |
| Textures and skies | Poly Haven and ambientCG | CC0 | Allowed | No, credited anyway | No | In use |
| Body shapes for people | MakeHuman | CC0 for exported shapes | Allowed | No, credited anyway | No | In use |
| Motion recordings of people getting up | CMU motion capture database | Free use, also in products sold. The data itself may not be resold | Allowed | Requested | No | In use by the old game. **Not planned for Pram Dad** |
| Typefaces Cabin and Archivo Narrow | Their authors | SIL OFL 1.1 | Allowed | Keep the licence file | On the fonts | In use |
| three.js, meshoptimizer, Vite | Their authors | MIT | Allowed | Keep the notice | No | In use |
| Jolt Physics | Jorrit Rouwe and contributors | MIT | Allowed | Keep the notice | No | Not planned for Pram Dad |

## Removed, and not to come back without a decision

| Asset | Why |
|---|---|
| Scanned landmark models under CC BY 4.0 | Replaced by original models on this branch. They are still in the published Phone Snatcher, with credit, as their licence allows |
| Names of real shops, pubs, offices and commercial landmarks | Replaced by invented names on this branch |

## Not allowed

Google Maps and Street View, transport operators' logos, liveries, typefaces and maps, photographs without a stated licence, commercial music, anything marked NonCommercial or NoDerivatives, and anything without a clear licence.

## ODbL: what we owe OpenStreetMap

1. Show the credit in the game, in the app and on the store page.
2. Keep a public, unrestricted copy of any map database we derive from it. The game itself can stay closed.
3. Do not mix ODbL and CC BY data in one database. Keep them as separate files.

## Doubts to clear before release

| # | Doubt | Action |
|---|---|---|
| 1 | The Toilet Map was built partly from OpenStreetMap and National Rail data. Its CC BY licence may not cover every row | Ask the publisher which rows, or use only rows that people added and checked |
| 2 | TfL says some of its data comes from others with their own terms. Its lift figures also conflict with other sources | Use it for order of stations and positions. Check lifts by hand |
| 3 | National Rail and Network Rail timetables need an account and acceptance of terms | Not used. Times are simulated |
| 4 | Landmarks, station names, the red bus, the black cab and the hire bike can carry trademark or design rights that a copyright licence does not cover | Keep designs generic and names factual. Have a solicitor check before launch |
| 5 | "Pram Dad" was not checked on the App Store or the UK trade mark register | Owner or solicitor to check before money is spent on the name |
| 6 | This repository is public under MIT | New Pram Dad art and writing placed here could be reused and sold by anybody |
| 7 | Overture's terms differ by data theme | Confirm for each file that is kept |
