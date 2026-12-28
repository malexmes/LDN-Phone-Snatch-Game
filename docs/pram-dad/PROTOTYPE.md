# The prototype: one day, one baby and the South Bank

**Its job is to answer two questions. Is it funny and absorbing for ten minutes? Does it survive on real phones?**

## What the player does

Steps 4 to 7 can be done in any order. There is no marked path, and there are three small things to discover.

1. Picks a home station from nine.
2. Packs the bag. There is never quite enough room.
3. Takes the train to Blackfriars, with a baby who has just woken up.
4. Pushes the pram along the South Bank in 3D: kerbs, crowds, cobbles and one flight of steps.
5. Deals with one feed, one nappy and one mystery cry.
6. Strides a longer loop on the map to build up the distance.
7. Finds coffee.
8. Goes home before the bath, or does not.
9. Gets a medal and a line from the baby.

It is a shortened Episode 1 day of about ten minutes with a 5 km target. The full 10 km comes in Milestone 4.

## What is in and what is out

| In | Out for now |
|---|---|
| One district, one small station hall, one cafe corner, one changing room | The rest of London |
| Dad with four moods and stains that last the day, a pram and a newborn with five faces | Other ages, clothes and prams |
| One surprise a day that no plan covers. Four of the needs: food, tiredness, cleanliness, comfort | The other four |
| Steps with three choices, and a stranger who may help | The four-way route planner |
| Rain | Wind and cold |
| Saves, sound, captions | Purchases, achievements |

## How it is built

| Step | Result | Check |
|---|---|---|
| 1. Rules | The day plays in text | A thousand simulated days: none impossible, medals spread sensibly |
| 2. South Bank cut to its own file | Dad walks with the pram | Under 500 MB loading and 300 MB playing, emulated |
| 3. Baby and care scenes | The day is playable from start to finish | Played through by an automatic player |
| 4. Private test link | You try it on your phone | See below |
| 5. The same day in an iOS app | Built on GitHub's Mac and run in the simulator | Simulator only, until there is a developer account |

## It passes if all of this is true

| Test | Pass |
|---|---|
| iPhone 16, in Safari and in Chrome | Three days in a row with no reload |
| One Android phone with 6 GB of memory | The same |
| Leaving the game for a phone call and coming back | Same moment, same mood |
| Closing the tab in the middle of a day | Same moment on return |
| Five people who are not us | Four of them want another day |

If the iPhone test fails twice after fixes, work stops and we look at the fallback together.

## What I need from you

- Approval to build it.
- A choice of home for the code. I suggest a new private repository.
- Your iPhone 16 for ten minutes at step 4, and somebody with an Android phone.
- For step 5 on a real iPhone or iPad: Apple Developer membership (99 US dollars a year) or a Mac with Xcode. The simulator does not need either.
