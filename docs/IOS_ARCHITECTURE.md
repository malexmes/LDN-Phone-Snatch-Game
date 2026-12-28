# iOS architecture: a SwiftUI app around the existing engine

**Proposal, awaiting approval.** SwiftUI owns everything outside the ride. The existing three.js engine owns the ride. A small, fixed set of messages joins them. The browser game keeps its own build and does not depend on the app.

## The shape

```
 LDN Phone Snatch (SwiftUI, iOS and iPadOS 17 or later)
 ├─ Screens     menu, loading, pause, settings, progress, bikes, errors
 ├─ Services    saves, haptics, sound session, Game Center*, StoreKit 2*
 ├─ GameHost    one WKWebView, its file handler, its watchdog
 │     ▲ events: ready, state, score, haptic, save, error
 │     ▼ commands: start, pause, resume, settings, equip, load save
 └─ Game.bundle a build of this repository made for the app
       three.js · game rules · Jolt (switchable) · London data
                                              * only once approved
```

## Seven decisions

| # | Decision | Why | Set aside |
|---|---|---|---|
| 1 | SwiftUI with our own WKWebView host | The brief asks for native screens. It gives control over memory, recovery and pausing | The Capacitor wrapper on `ios-wrapper`. Its signing workflow and Apple guide are worth keeping |
| 2 | Lowest version iOS 17 | The page needs features from Safari 16.4 | SwiftUI's own `WebView`, which needs iOS 26 |
| 3 | Serve files through a custom scheme, `ldn://game/` | Modules fail from `file://`. It opens no network port | A small web server inside the app |
| 4 | A separate app build, `npm run build:ios` | Drops the zipped start and its import map, and leaves out unused features | Shipping the website's build unchanged |
| 5 | One web view, kept alive between rides | Loading is the highest point for memory. It should happen once | A new web view for each ride |
| 6 | The app holds the master copy of saves | A web view's storage may be cleared. A native file survives | `localStorage` alone |
| 7 | One game core, shared by both versions | Two copies would drift apart | A fork of the game for iOS |

## The bridge between Swift and JavaScript

Messages are JSON with a version number. Unknown messages are ignored. Swift checks every value that arrives.

| To the game | From the game |
|---|---|
| `start {area, rider, bike}` | `ready {version}` |
| `pause`, `resume`, `quit` | `state {loading, title, run, over}` with progress |
| `settings {music, effects, quality, haptics}` | `result {cash, phones, level, time, reason}` |
| `save {data}` when starting | `save {data}` when something changes |
| `memory {warning}` | `haptic {kind}`, `error {text}` |

On the JavaScript side this is one new file, `src/native.js`. It does nothing in a browser. The game already has the hooks it needs: `start`, `end`, `save`, `buzz` and the pause screen in `src/snatch/index.js`.

## Pausing and recovery

| Event | Response |
|---|---|
| App switched, screen locked or a call arrives | Pause the ride at once, save, silence the sound |
| Return | Stay on the pause screen. The player chooses when to resume |
| Memory warning | Tell the game to drop to its lighter mode |
| The web view is stopped by the system | Show a native recovery screen, reload the lighter version and keep all saved progress. The ride in hand is lost |
| Two stops in a row | Stop reloading. Offer the lightest mode and a support link |
| WebGL or WebAssembly missing, as in Lockdown Mode | Explain it in plain words |

## iPhone and iPad

| | iPhone | iPad |
|---|---|---|
| Ride | Full screen, portrait first. Landscape kept | Full screen, both ways |
| Controls | Thumb arcs in the lower corners | The same physical size, near the edges where hands hold the device. Not stretched |
| Menus | One column | Two columns: list and detail |
| Quality | Today's phone build | A new middle setting, chosen by measuring. Today an iPad gets the phone build |

## Folders

```
ios/                 the Xcode project and its tests
  App/  GameHost/  Bridge/  Screens/  Services/  Tests/  UITests/
src/native.js        the JavaScript end of the bridge
tools/build-ios.mjs  makes ios/Game.bundle, which is not committed
```

The website keeps `npm run build` and its own publishing workflow. A change for the app that affects the browser game must pass the browser checks first.

## Security

- Only files in the app's own bundle are served. Paths that lead outside it are refused.
- The web view may not go to any other address. Links in the credits open in Safari.
- No key, certificate or password is kept in the repository.
