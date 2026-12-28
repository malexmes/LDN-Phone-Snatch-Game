# iOS feasibility: the game can very likely run inside an iPhone and iPad app

**Verdict: go, subject to a proof of concept on a real iPhone.** Nothing found in the code or in Apple's and WebKit's published material rules it out. Four points can only be settled on a device. They are listed under [What only a device can answer](#what-only-a-device-can-answer).

Audit date: 28 December 2026, at commit `1695f3e`.

## What has been proven so far, and what has not

| Stage | State | Evidence |
|---|---|---|
| Browser game built | Yes | `npm run build`, and the project's checks pass on GitHub |
| Browser game tested in an emulated phone | Yes | Chromium with an iPhone profile. This is not Safari and does not enforce Apple's memory limit |
| Browser game on a physical iPhone | One report | The owner completed a ride on an iPhone 16 in the browser, on version 2 of the phone build |
| Runs with no internet | In Chromium only | The game made no request outside its own files, and a ride ran with the network cut |
| Native app code written | An older wrapper only | Branch `ios-wrapper`, using Capacitor. Never built |
| Native build, simulator, physical iPhone in WKWebView, physical iPad, TestFlight, submitted, approved | **No, none of these** | |

## The game is self-contained, which suits an app

| Part | What is there | In an app |
|---|---|---|
| Entry | `index.html` starts `src/main.js`. The phone game sits on top in `src/snatch/` | Load from the bundle |
| Size | 73 MB built in 193 files, of which 63 MB is data. An emulated phone fetched about 31 MB for a West End ride | The whole build can ship in the app |
| Renderer | three.js 0.188 on WebGL 2 | Supported in WKWebView |
| Physics | Jolt 1.1.2 as WebAssembly, one thread, no shared memory | No special headers are needed |
| Build | Vite 8. The page unzips the code and starts it through an import map that points at a blob | **Uncertain in WKWebView.** A plain build for the app avoids it |
| Saves | `localStorage` only: `london-phone-snatcher`, `london-bike`, `lps-*` | Copy to native storage |
| Sound | Music and effects are made by code. Decoding is in a worker | Works after a tap. Needs care after a phone call |
| Controls | Pointer events: a steering zone and buttons for Snatch, Boost, Brake, Hop and View | Works |
| Vibration | `navigator.vibrate`, which WebKit has never shipped | Silent on every iPhone today. Needs native haptics |
| Network | Shared rides, voice chat and live roads exist but are off unless a server is configured | Leave out of the app |

## Jolt works, but phones do not load it at present

This matters because the brief asks for Jolt to be preserved.

- The bike, traffic and collisions with walls do **not** use Jolt. They are the game's own code. Jolt only drives people who are knocked over (`src/ragdoll/`).
- To stop the browser crashes, phones and tablets now skip Jolt and use a plain falling animation (`src/people.js`). Computers still use it.
- Measured here in Node: the engine reserves **128 MB** as soon as it starts, from a 2.0 MB file, in about 60 ms.

**Recommendation:** put Jolt behind a switch in the proof of concept, measure both ways, and turn it on wherever the device has room. It is likely to suit the iPad first. A smaller starting reserve would need our own build of Jolt, which is possible.

## Memory is the constraint that decides quality

| Measure, emulated phone, West End | Before | Now |
|---|---|---|
| Estimated total while riding | About 880 MB | About 410 MB |
| Main page process at its highest while loading | About 1,270 MB | About 980 MB |

- Apple publishes no limit for a web view. Developers report being stopped at figures between about 1.5 GB and 2 GB.
- Apple's "increased memory limit" setting raises the app's own limit. A developer reports that it does not help the web view, which runs as a separate process.
- Loading, not riding, is now the highest point. It is the next thing to cut.

## Frame rate: plan for 60 at best

- WKWebView draws at about 60 frames a second. No public way to reach 120 was found, and private methods risk rejection.
- Low Power Mode drops it to 30. The game must stay fair at 30.
- **No frame rate has been measured on a device**, so none is promised.

## What works in WKWebView, by strength of evidence

| Question | Answer | Strength |
|---|---|---|
| WebAssembly at full speed inside an app | Yes. The web process carries that right, so the app needs none | WebKit source |
| Loading files by `file://` | Avoid. Code modules fail | Developer reports |
| Loading files by a custom scheme | Yes, and treated as a secure page | WebKit source |
| Import map pointing at a blob | Unknown | None found |
| Module workers from a custom scheme | Unknown. The game has three | None found |
| Saves kept under a custom scheme | Unknown | None found |
| Lockdown Mode | WebGL is switched off. WebAssembly is reported off | WebKit source and reports |

## What only a device can answer

1. Do the module workers start from a custom scheme?
2. What is the highest memory use, with and without Jolt, on the iPhone 16 and the iPad A16?
3. Does sound come back after a phone call?
4. Is the saved game still there after the app is closed and reopened?

## Sources

- [WebKit: which pages count as secure](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/page/SecurityOrigin.cpp)
- [WebKit: rights of the web process](https://github.com/WebKit/WebKit/blob/main/Source/WebKit/Scripts/process-entitlements.sh)
- [WebKit: request for a higher web memory limit, declined](https://bugs.webkit.org/show_bug.cgi?id=274637)
- [WebKit: 120 Hz request](https://bugs.webkit.org/show_bug.cgi?id=294338) and [30 in Low Power Mode](https://bugs.webkit.org/show_bug.cgi?id=215745)
- [WebKit: silent sound after a call](https://bugs.webkit.org/show_bug.cgi?id=240646)
- [Developer report of a stop at 2,048 MB](https://developer.apple.com/forums/thread/823061)
- [Developer report on `file://` modules](https://developer.apple.com/forums/thread/705380)
