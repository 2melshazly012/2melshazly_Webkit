# THE MZ WebKit

> **A Feature-Rich PS4 Exploit & Homebrew Host | Exploits • Payloads • GoldHEN • Homebrew • Modding Tools**

THE MZ WebKit is a PlayStation 4 browser experience that brings exploit launching, payloads, homebrew, and console utilities together in one purple themed interface.

## What’s inside

- **Firmware-aware launch screen** for supported PS4 system software from **5.05 through 14.02**, with gaps where no firmware path is configured.
- **HEN selection** for GoldHEN, PS4HEN, and nexHEN, with matching local payload files and a one-button launch flow.
- **Offline cache updater** for the site pages, exploit resources, and bundled payloads, with progress shown while caching.
- **Homebrew Apps library** with app cards, direct BIN downloads, PKG links, and favorites.
- **Tools library** for available PS4 payloads and utilities, including Linux payload options.
- **My PS4** page for saved favorites and the last HEN payload successfully launched from this host.
- **PS4 browser focused controls** and a responsive interface for console and desktop screens.
- **About and contacts** with THE MZ project credit and community links.

## Run it

Open `index.html` from a web host, then use **Update Cache** while online before trying to use the cached site offline. The exploit and payload files are served from this repository’s static paths.

### GitHub Pages notes

GitHub Pages serves the static website and bundled files. It does not run the optional companion server routes (`/api/payload/status`, `/api/payload`, and `/api/install`). As a result, server-based HEN status checks, remote payload forwarding, and PKG install requests need a separately running compatible companion service. Browser-based exploit launching and static downloads use the hosted files directly.

## Credits

Designed and developed by **The_MZ**. Open-source components retain their original license and attribution files in the project. Payloads and homebrew packages remain the property of their respective authors.

## Responsible use

For homebrew development and research on consoles you own or are authorized to modify. Firmware support and payload behavior vary by console and system software.
