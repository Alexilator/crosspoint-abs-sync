# Audiobookshelf Sync for CrossPoint Reader

Download all CrossPoint-compatible ebooks (`.epub`, `.txt`, `.md`, `.xtc`,
`.xtch`) from your self-hosted Audiobookshelf server straight to your reader's
SD card using your server URL, username, and password.

## Features

- **One-click bulk sync** from the CrossPoint Plugins web page: signs in with
  username and password, scans all book libraries (or a selected library), skips
  incompatible formats like PDF/AZW3/MOBI, and streams every compatible ebook
  directly to the SD card in resumable chunks.
- **Incremental sync**: tracks synced items and checks the SD card so unchanged
  books are skipped and updated or deleted books are re-downloaded.
- **Supplementary ebooks**: optionally finds compatible companion ebooks stored
  as supplementary files alongside audiobooks.
- **On-device catalog**: browse libraries and download individual ebooks
  directly from **Home -> Plugins -> Audiobookshelf Sync** after initial setup.
- **Metadata sidecars**: writes `<book>.meta.json` with `abs_item_id` alongside
  each downloaded ebook.
- **Automation support**: exposes a `sync` action on CrossPoint's plugin job
  queue (`/api/plugin-jobs` + `/plugins-run`).

## Requirements

- CrossPoint Reader firmware with **Settings -> Connectivity -> Plugins**
  enabled.
- Network reachability from the reader to your Audiobookshelf server.
- Local Audiobookshelf account (username and password).

## Security Notice

Credentials and auth tokens are saved on the SD card inside the plugin folder
(`config.json` and `token.json`). Treat the SD card accordingly.
