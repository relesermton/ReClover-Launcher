# ReClover Launcher

A local-first Eaglercraft launcher, forked from
[Beacon Launcher](https://beaconlauncher.r0binh00d.online) (which itself forked
Ampler Launcher by irv77). ReClover keeps Beacon's UI, themes, skin editor,
servers, mods marketplace and installation system, and points the game catalog
at the Eaglercraft builds already in this workspace.

## Run it

The built-in catalog links to clients in sibling folders
(`../Eaglercraft 26.3/...`), so serve the workspace root, not this folder:

```sh
cd ReClover-Launcher
python3 serve.py          # or double-click start.command on macOS
```

Open <http://localhost:8080/ReClover-Launcher/>.

## What changed from Beacon

- Rebranded to **ReClover Launcher** (clover logo, titles, about/FAQ text).
- Removed the intro video - the launcher mounts instantly.
- Removed AdSense, Google Tag Manager and the upstream analytics pings.
- **New:** launcher background picker in Settings - edition default, bundled
  presets, or your own uploaded image (resized and saved locally).
- **New:** Bedrock Edition and Clients sidebar tabs, each with its own catalog,
  dropdown, installations and saved selection.
- **New:** credits and contributors are text-only, restyled like the Minecraft
  End credits; Eaglerinth is shown as text instead of a logo image.
- **New:** version search, favourite builds (★) with a favourites-only filter,
  a random build button, and `Ctrl/Cmd+K` or `/` to jump into the search.
- **New:** the Stats screen lists your top builds and can reset local stats.
- **New:** Export / Import launcher data as a JSON backup in Settings.
- The full Eaglercraft library ships in `mc/` and the original Beacon catalog
  (`base.json`, `modded.json`, `assisted.json`) is restored.
- Stats screen reads on-device counters instead of a shared counter and
  Google Form ratings.
- Downloads (`base-downloads.json`, `modded-downloads.json`) offer the bundled
  clients.
- Resource packs are read from `assets/json/packs.json` plus anything you add,
  which is stored in localStorage - no upstream worker.
- Removed upstream Discord / GitHub / release / review links.
- Kept attribution to irv77, Dutch Ducks Development, StarlightGG,
  TheCreationKing and the Eaglercraft project in the Credits screens.

## Layout

```
ReClover-Launcher/
  index.html          launcher shell
  css/                Beacon stylesheets
  js/index.js         launcher logic
  assets/json/        catalog, packs, servers, mods, FAQ, patch notes
  assets/images/      UI art and icons
  skineditor/         Unity WebGL skin editor
  minimal/            minimal build list
  serve.py            local server rooted at the workspace
  start.command       macOS double-click launcher
```

## Adding a build

Add an entry to `assets/json/base.json`:

```json
{
  "title": "My Build",
  "version": "1.0",
  "icon": "./assets/images/mc-icons/grass.png",
  "link": "../path/to/client.html",
  "active": true
}
```

`link` can be a relative path or a full URL.

## Notes

- Some builds (the split NeoJs web build, the Bedrock port) need the local
  server to load their extra files.
- Not affiliated with Mojang Studios or Microsoft. Minecraft is a trademark of
  Mojang Studios.
- ReClover is a personal fork; the upstream launcher code belongs to its
  original authors.

## Publish it as a website

This folder is already a git repository with an initial commit, a Pages
workflow and a `.nojekyll` file. You only need GitHub access:

```sh
gh auth login                                              # one time
gh repo create ReClover-Launcher --public --source=. --push
```

Without the GitHub CLI:

```sh
git remote add origin https://github.com/<you>/ReClover-Launcher.git
git push -u origin main
```

Then on GitHub open **Settings -> Pages** and set the source to
**Deploy from a branch**, branch `main`, folder `/ (root)`.

> `mc/` (the 3.7GB client library) is git-ignored on purpose: GitHub Pages has
> a 1GB site limit and the clients are served far better from your machine.
> The hosted launcher UI works, but version links only resolve when the
> clients sit next to it - run `python3 serve.py` locally for full play.
