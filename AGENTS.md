# Pram Dad: permanent development rules

Read this before changing anything. It holds the owner's standing requirements. Design is in `docs/pram-dad/`.

## The product

- **Pram Dad**, "London is hard enough. Try doing it with a baby." A funny, warm game about a father, a pram and a day in London.
- **iPhone only for now** (owner's decision, 28 December 2026): the iPhone browser first, then a native iPhone app. iPad and Android wait. It must not crash. Stability comes before looks.
- The story runs in **clear episodes**. The baby grows from newborn to toddler, and what the baby needs changes with age.
- Every day has the same spine: leave a home station between St Albans City and London, walk 10 km, look after the baby and be home before dinner and bath time.
- The player can **explore London freely**. The day has a start and an end, never a fixed route.
- Humour is kind. It never mocks parents, children, disabled people or strangers. Nothing frightening or harmful ever happens to the baby.

## Never

1. Destroy, overwrite or break the original games. London Phone Snatcher is on `main` and `original-phone-snatcher`. Vigilante Man is on `vigilante-man`.
2. Commit passwords, API keys, private keys, certificates or signing files.
3. Submit to the App Store, or change what the public link shows, without the owner's explicit approval.
4. Start monetisation work or a major architectural change without approval.
5. Collect personal data, ask for the player's real location or require an account.
6. Use an asset that is not in `docs/ASSET_LICENSING.md` with its licence checked. "Found on the internet" is not a licence.
7. Name a real company, or use a transport operator's logo, livery or typeface, or imply a partnership.
8. State that a place is step-free or has baby changing unless a dated source says so. Otherwise it is "unknown".
9. Present a simulated timetable as a real one.
10. Give parenting advice that conflicts with the NHS, even as a joke.

## Always

- Licences must allow commercial use, changes and redistribution with no individual permission: public domain, CC0, MIT, Apache 2.0, BSD, OFL, OGL, CC BY 4.0. ODbL is allowed for map data, with attribution and an openly available copy of the derived database.
- Keep the memory budget in `docs/pram-dad/ARCHITECTURE.md`. A change that breaks it does not merge.
- Keep game rules free of drawing code, so that they can be tested without a browser.
- Save after every action. If a phone closes the page, the player loses nothing.
- Use small Git checkpoints with plain messages.
- British English. Short sentences.

## Report honestly

Use these words exactly, and never a later one without evidence: written, built, tested in an emulated phone, tested in the iOS simulator, tested on a physical iPhone, on TestFlight, submitted, approved.

After each milestone: what was done, files changed, tests and results, problems, decisions, licence doubts and what comes next. Then wait for approval.
