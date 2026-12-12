# Audiobookshelf Sync

Sync all CrossPoint-compatible ebooks from your Audiobookshelf server to your
Xteink X3 (or any CrossPoint Reader device).

## Quick Setup

1. On your reader, enable **Settings -> Connectivity -> Plugins**.
2. Start **File Transfer** (join your Wi-Fi network) and open the reader's web
   interface in a browser on your phone or computer.
3. Open the **Plugins** page and find **Audiobookshelf Sync**.
4. Enter your Audiobookshelf **Server URL** (including `http://` or `https://`),
   **Username**, and **Password**.
5. Click **Test Login** to verify credentials and load your book libraries, then
   click **Save Settings**.
6. Click **Sync All Compatible Ebooks** to download every compatible ebook to
   your SD card.

## Compatible Ebook Formats

CrossPoint natively reads:

- `.epub`
- `.txt`
- `.md`
- `.xtc` and `.xtch`

Other formats hosted in Audiobookshelf (such as `.pdf`, `.mobi`, `.azw3`,
`.cbr`, and `.cbz`) are skipped automatically and reported in the sync summary.

## On-Device Browsing

After saving settings in the Plugins web page, you can also browse and download
individual ebooks directly on your reader under **Home -> Plugins ->
Audiobookshelf Sync**. Bulk syncing all compatible ebooks runs from the Plugins
web page (or via the headless `sync` plugin job action on `/plugins-run`).

## Credential Storage

Your server URL, username, password, and access token are stored in plain text
in `config.json` and `token.json` inside this plugin's folder on the SD card.
Use **Clear Settings** in the Plugins web page to remove them.

Licensed under the GNU General Public License v3.0 (GPL-3.0).
