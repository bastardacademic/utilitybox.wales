---
title: "The 2026 Tools List, part 1"
date: 2026-12-28T12:00:00.000Z
description: "Part 1 of my 2026 tools list: a headless Debian homelab server on an old Dell Precision, with Docker, 43 containers and links to every project."
---
Normally when I do this list, it's just a few short paragraphs about a couple of new bits of software for my phone or my laptop. This year, however, is slightly different. My workhorse replacement workstation (a decade+ year old Dell Precision 7510) had decided it really didn't like Windows any longer, and kept shutting down due to overheating, so I ended up having to replace it. For a lark, I thought I'd put a headless Linux OS on there and see what would happen. It worked a treat: no overheating, no need for a cooling pad, no overly loud fans running.

Fantastic.

Next step then, was building up the server, and adding useful services for monitoring, security, media and library management, things that would be useful to learn, and anything else that I fancied really. The following tables describe what's on the server directly, a description, and a link to where it can be downloaded if you are interested in having a go yourself!

## On the server (Debian packages and installers)

| Software | What it does |
|---|---|
| [Debian 13](https://www.debian.org/) | Operating system |
| [Docker Engine + Compose](https://docs.docker.com/engine/install/debian/) | Runs every service in containers |
| [Tailscale](https://tailscale.com/kb/1031/install-linux) | Private network; Serve gives each app HTTPS on the tailnet |
| [Samba](https://www.samba.org/) | File shares (media, library) |
| [ufw](https://launchpad.net/ufw) | Firewall |
| [unattended-upgrades](https://wiki.debian.org/UnattendedUpgrades) | Automatic Debian security updates |
| [smartmontools](https://www.smartmontools.org/) | Disk health checks and alerts |
| [lm-sensors](https://github.com/lm-sensors/lm-sensors) | Temperature and fan readings |
| [needrestart](https://github.com/liske/needrestart) | Lists services that need a restart after updates |
| [rsync / rrsync](https://rsync.samba.org/) | Backup puller |
| [MEGAcmd 2.6.0](https://github.com/meganz/MEGAcmd) | Two-way sync of the library drive with MEGA |
| [Lynis](https://github.com/CISOfy/lynis) | Hardening audit |
| [AIDE](https://github.com/aide/aide) | File integrity checks |
| [auditd](https://github.com/linux-audit/audit-userspace) | Audit log of sensitive files and commands |
| [Falco](https://github.com/falcosecurity/falco) | Runtime threat detection |
| [Grype](https://github.com/anchore/grype) | Weekly image vulnerability scan |
| [Wazuh agent](https://github.com/wazuh/wazuh) | Sends host events to the Wazuh manager |

## Containers

| Software | What it does |
|---|---|
| [13ft](https://github.com/wasi-master/13ft) | Paywall reader |
| [Actual Budget](https://github.com/actualbudget/actual) | Personal budget |
| [AdGuard Home](https://github.com/AdguardTeam/AdGuardHome) | DNS filter for the house and the tailnet |
| [Audiobookshelf](https://github.com/advplyr/audiobookshelf) | Audiobooks, radio dramas, lectures and podcasts |
| [Beszel](https://github.com/henrygd/beszel) | System and container metrics |
| [changedetection.io](https://github.com/dgtlmoon/changedetection.io) | Web page change alerts |
| [Collabora CODE](https://www.collaboraonline.com/code/) | Office editor for Nextcloud (replaces Nextcloud's built-in CODE server) |
| [ConvertX](https://github.com/C4illin/ConvertX) | File format converter |
| [Diun](https://github.com/crazy-max/diun) | Image updates |
| [Docker socket proxy](https://github.com/Tecnativa/docker-socket-proxy) | Read-only Docker API |
| [Dozzle](https://github.com/amir20/dozzle) | Container log viewer |
| [Excuse Haiku](/tools/excuse-haiku/) | A daily sysadmin excuse as a haiku; a quick something I cobbled together using existing BOFH excuses (personal Forgejo repository, and on this site) |
| [Forgejo](https://codeberg.org/forgejo/forgejo) | Git repository |
| [FreshRSS](https://github.com/FreshRSS/FreshRSS) | RSS reader; SQLite |
| [Grimoire](https://grimoirecodex.org/) | TTRPG book library with OCR and OPDS |
| [Haven](https://github.com/havenweb/haven) | Private family blog |
| [HolyArrs](https://hub.docker.com/r/holyarrs/holyarrs) | TV, film, anime and music library manager (Docker Hub holyarrs/holyarrs, AGPL-3.0) |
| [Homepage](https://github.com/gethomepage/homepage) | Dashboard of tiles |
| [Immich](https://github.com/immich-app/immich) | Photo library |
| [Jellyfin](https://github.com/jellyfin/jellyfin) | Media server |
| [JupyterLite](https://github.com/jupyterlite/jupyterlite) | Coding in the browser |
| [KinKudos](https://kinkudos.app) | Family kudos and rewards app (release archive checked with SHA256) |
| [Komga](https://github.com/gotson/komga) | Comics and ebooks; OPDS |
| [Linkwarden](https://github.com/linkwarden/linkwarden) | Bookmarks saved with a screenshot, PDF and HTML copy |
| [Mealie](https://github.com/mealie-recipes/mealie) | Recipes and meal plans |
| [MediaCMS](https://github.com/mediacms-io/mediacms) | Family Videos: the children's vlogs; sign-in required, no sign-up |
| [n8n](https://github.com/n8n-io/n8n) | Automation: the update approval flow; SQLite |
| [Navidrome](https://github.com/navidrome/navidrome) | Music streaming over the Subsonic API |
| [Nextcloud](https://github.com/nextcloud/docker) | Files, calendar, contacts and Nextcloud Office |
| [NocoDB](https://github.com/nocodb/nocodb) | Spreadsheet-style database; SQLite |
| [ntfy](https://github.com/binwiederhier/ntfy) | Push alerts to the phone; deny-all, read-only phone user, one publisher token per sender |
| [Opengist](https://github.com/thomiceli/opengist) | Self-hosted pastebin |
| [Paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | Document scanning and archive; Syncthing Scans folder is its consume folder |
| [Pocket ID](https://github.com/pocket-id/pocket-id) | Passkey sign-in (OIDC), used by Beszel |
| [qBittorrent](https://github.com/linuxserver/docker-qbittorrent) | Download client for HolyArrs and ROMarr |
| [ROMarr](https://github.com/blizzhacker/romarr) | Game library manager; plugins from the ROM Hub forges (ghcr.io/blizzhacker/romarr, MIT) |
| [Scrutiny](https://github.com/AnalogJ/scrutiny) | Disk health (SMART) dashboard |
| [SO-CRATES](https://github.com/dougburks/so-crates) | App behind Warpgate (login and TOTP); never exposed with Funnel |
| [Syncthing](https://github.com/syncthing/syncthing) | File sync |
| [Uptime Kuma](https://github.com/louislam/uptime-kuma) | Service monitors |
| [Warpgate](https://github.com/warp-tech/warpgate) | Bastion with login and TOTP |
| [Wazuh (single node)](https://github.com/wazuh/wazuh-docker) | SIEM |
| [World Monitor](https://github.com/koala73/worldmonitor) | News and data dashboard, with an AIS relay; seeded every 6 hours |

I'm currently looking to add to the above with Caddy and Infisical, given the latter have released a free licence for homelabs - I'll let you know how that goes in the new year!

**Next time:** [daily drivers and what's on my phone](/blog/2026-tools-list-part-2/). This will be an important one for you Android users, given what Google are about to do - see [keepandroidopen.org](https://keepandroidopen.org) for more on that!
