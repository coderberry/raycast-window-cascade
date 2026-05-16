# Cascade Windows

A Raycast extension that cascades every visible macOS window so each window's top-left corner stays clickable — like the classic "Window > Arrange All" from System 7, but for the modern Mac.

Powered by [Hammerspoon](https://www.hammerspoon.org/).

## Why Hammerspoon?

macOS doesn't give Raycast (or any other app) a clean, universal API for moving every visible window. AppleScript's `System Events` can't reach Chrome, most Electron apps (VS Code, Slack, Discord, Notion), or many terminal emulators. Hammerspoon hooks into the Accessibility API at a lower level and handles every standard window correctly, so this extension delegates the actual window-moving work to a small Lua script you load into Hammerspoon once.

## Install

### 1. Install the Raycast extension

**From the Raycast Store** (once published): search for **Cascade Windows** and click Install.

**From source** (pre-publish or local development):

```bash
git clone https://github.com/coderberry/raycast-window-cascade.git
cd raycast-window-cascade
npm install
npm run dev
```

`npm run dev` opens Raycast with the extension loaded in development mode. Close it with `Ctrl+C` when finished.

### 2. Install and configure Hammerspoon

```bash
brew install --cask hammerspoon
```

Or download from [hammerspoon.org](https://www.hammerspoon.org/).

Launch Hammerspoon and grant Accessibility permission when prompted (`System Settings → Privacy & Security → Accessibility`).

### 3. Load the cascade script

Append the contents of [`hammerspoon/cascade-windows.lua`](hammerspoon/cascade-windows.lua) to your Hammerspoon config:

```bash
cat hammerspoon/cascade-windows.lua >> ~/.hammerspoon/init.lua
```

From the Hammerspoon menu bar icon, choose **Reload Config**.

The Lua script also registers `Cmd+Alt+Ctrl+C` as a standalone Hammerspoon hotkey, which works even without Raycast.

## Usage

In Raycast, search for **Cascade Windows** and hit `Enter`. Optionally bind it to a global hotkey in Raycast's settings.

If Hammerspoon isn't installed, the extension shows a toast with a one-click link to hammerspoon.org.

## Preferences

| Preference                    | Default | What it does                                          |
| ----------------------------- | ------- | ----------------------------------------------------- |
| Cascade Offset (px)           | 36      | Pixels between each window's top-left corner.         |
| Left Inset (px)               | 40      | First window's distance from the left of the screen.  |
| Top Inset (px)                | 60      | First window's distance from the top of the screen.   |
| Right Margin (px)             | 20      | Empty space to the right of the last window.          |
| Bottom Margin (px)            | 40      | Empty space below the last window.                    |
| Minimum Window Width (px)     | 600     | Floor for the computed window width.                  |
| Minimum Window Height (px)    | 400     | Floor for the computed window height.                 |

Preferences are passed to the Hammerspoon script via URL query parameters every time the command runs, so changes take effect immediately — no Hammerspoon reload required.

## Roadmap

Tracked as GitHub issues. Contributions welcome.

- [ ] [#4 Multi-display support](https://github.com/coderberry/raycast-window-cascade/issues/4) — cascade on the focused screen, or across all screens.
- [ ] [#3 Undo command](https://github.com/coderberry/raycast-window-cascade/issues/3) — snapshot window frames before cascading, expose a "Restore Previous Layout" command.
- [ ] [#1 Per-app filter](https://github.com/coderberry/raycast-window-cascade/issues/1) — allowlist/denylist of bundle IDs (skip Music, Calendar, etc.).
- [ ] [#5 Cascade styles](https://github.com/coderberry/raycast-window-cascade/issues/5) — dropdown for classic diagonal (current), grid, fan, or "focused app only".
- [ ] [#2 Package the Lua as a Hammerspoon Spoon](https://github.com/coderberry/raycast-window-cascade/issues/2) — let Hammerspoon users install via `hs.loadSpoon("CascadeWindows")`.

See the [Issues](https://github.com/coderberry/raycast-window-cascade/issues) tab for individual tickets.

## License

MIT — see [LICENSE](LICENSE).
