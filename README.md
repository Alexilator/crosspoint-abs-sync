# crosspoint-abs-sync

Audiobookshelf ebook sync plugin for [CrossPoint Reader](https://github.com/crosspoint-reader/crosspoint-reader) (tested for Xteink X3 and other CrossPoint devices).

Downloads all CrossPoint-compatible ebooks (`.epub`, `.txt`, `.md`, `.xtc`, `.xtch`) hosted on your [Audiobookshelf](https://www.audiobookshelf.org/) server directly to your reader's SD card using your server URL, username, and password.

## How It Works

CrossPoint keeps integrations off the firmware using SD-card plugins:

1. **WebUI bulk sync (`plugin.js` on `/plugins`)** — Enter your Audiobookshelf **Server URL**, **Username**, and **Password**, then click **Sync All Compatible Ebooks**. The plugin signs in, scans your book libraries (including optional supplementary ebooks), skips incompatible formats (`.pdf`, `.mobi`, `.azw3`, `.cbr`, `.cbz`), skips unchanged books already on your SD card, streams new or updated ebooks directly from Audiobookshelf to the SD card in resumable chunks, and writes `<book>.meta.json` sidecars.
2. **On-device catalog (`device.json` under Home -> Plugins)** — After saving your settings in the Plugins web page, you can also browse your Audiobookshelf libraries and download individual ebooks directly on your Xteink X3 without a browser.
3. **Headless automation (`sync` job action)** — Exposes a `sync` action on CrossPoint's plugin job queue (`/api/plugin-jobs` + `/plugins-run`) so scripts or companion tools can trigger a full sync automatically.

> **Why bulk sync runs in the Plugins web page:** CrossPoint does not execute arbitrary JavaScript on the Xteink X3's ESP32-C3; on-device `device.json` manifests are single-item catalog browsers. Keep the Plugins web page open on your phone or computer while a bulk sync runs.

## Compatible Ebook Formats

CrossPoint Reader natively reads:

- `.epub`
- `.txt`
- `.md`
- `.xtc` / `.xtch`

Other ebook formats stored in Audiobookshelf (such as `.pdf`, `.mobi`, `.azw3`, `.cbr`, `.cbz`) are skipped automatically and summarized at the end of each sync.

## Installation

### Option 1: Plugin Hub

Once indexed in [CrossPoint Plugin Hub](https://github.com/crosspoint-reader/crosspoint-plugin-hub), install **Audiobookshelf Sync** directly from **Home -> Plugins -> Plugin Hub** on your device or from the Plugin Hub card on the `/plugins` web page.

### Option 2: Manual SD Card Install

1. Download the latest release or clone this repository.
2. Copy the contents of `abs-sync.crosspoint-plugin/` onto your reader's SD card at:
   - `/.crosspoint/plugins/abs-sync/` (or `/plugins/abs-sync/`)
3. On your Xteink X3, enable **Settings -> Connectivity -> Plugins**.
4. Open **File Transfer** on the reader, join your Wi-Fi network, and open the reader's web interface in a browser.
5. Go to **Plugins -> Audiobookshelf Sync**, enter your **Server URL**, **Username**, and **Password**, and click **Test Login** or **Sync All Compatible Ebooks**.

## Triggering a Headless Sync (Optional)

With the reader on Wi-Fi and `http://crosspoint.local/plugins-run` open in a browser tab or webview:

```bash
curl -X POST http://crosspoint.local/api/plugin-jobs \
  -H 'Content-Type: application/json' \
  -d '{"plugin":"abs-sync","action":"sync","args":{}}'
```

Pass `"args":{"force":true}` to re-download existing files.

## Security Note

Your Audiobookshelf Server URL, username, password, and access token are saved in plain text in `config.json` and `token.json` inside the plugin folder on your SD card. Use **Clear Settings** in the plugin UI to erase them before sharing or disposing of the SD card.

## Development & Tests

Requires Node.js 20+ (no external npm dependencies):

```bash
npm test
```

## License

This project is licensed under the **GNU General Public License v3.0 (GPL-3.0)** — see [LICENSE](LICENSE) for the full text.
