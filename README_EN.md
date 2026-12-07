<div align="center">

<img src="docs/images/logo.png" width="120" height="120" alt="WujiPlayer Logo" />

# WujiPlayer (无极播放器)

**Pure-Native Four-Platform Local Cinema, Adaptive Dolby Vision &amp; Hi-Fi Lossless Music Player**

*Zero Electron. Zero WebView. Zero Mac Catalyst. Built natively for Android, iOS / iPadOS, macOS, and Windows — uniting multi-engine video playback with Dolby Vision SDR tone mapping, real-time Anime4K shaders, on-device Whisper AI subtitles, a 10-band parametric EQ vinyl music library, cross-platform audio tag write-back, and NAS / private cloud streaming.*

[![Website](https://img.shields.io/badge/Website-Promotional%20Site-38D6EE?style=flat-square)](https://smxj1314.github.io/wuji-player/)
[![Platforms](https://img.shields.io/badge/Platforms-Android%20%7C%20iOS%20%7C%20macOS%20%7C%20Windows-F2DAB0?style=flat-square)](#four-platform-native-architecture)
[![Engines](https://img.shields.io/badge/Engines-Media3%20%2F%20AVPlayer%20%2F%20MF%20%2B%20libVLC%20%2B%20libmpv-0EA5E9?style=flat-square)](#1-multi-engine-video--adaptive-dolby-vision)
[![Privacy](https://img.shields.io/badge/Privacy-Offline%20First%20%7C%20Opt--in%20Cloud-10B981?style=flat-square)](#privacy-boundaries--compatibility)

**[简体中文](README.md)** | **English** | **[Interactive Promotional Site (GitHub Pages)](https://smxj1314.github.io/wuji-player/)** (source in [`docs/index.html`](docs/index.html))

[4 Platforms](#four-platform-native-architecture) · [Cinema &amp; Dolby](#1-multi-engine-video--adaptive-dolby-vision) · [Hi-Fi Music &amp; Tags](#2-hi-fi-music-studio--native-tag-engine) · [AI Subtitles](#3-on-device-ai-subtitle-workflow--language-learning) · [NAS &amp; Wi-Fi Transfer](#4-local-folders-nas-private-clouds--wi-fi-transfer) · [Screenshots](#real-interface-captures) · [Privacy &amp; Status](#privacy-boundaries--compatibility)

</div>

---

<p align="center">
  <img src="docs/images/feature-banner.png" alt="WujiPlayer Brand Banner" width="88%" />
</p>

## Why WujiPlayer?

Home-theater enthusiasts and lossless music collectors typically juggle separate apps for video playback, audiophile music libraries, NAS/private cloud servers, AI speech-to-subtitle tools, and audio tag editors — while Dolby Vision content on SDR screens often turns green, washed out, or clipped.

**WujiPlayer** unifies these workflows on a **pure-native four-platform architecture** with consistent core playback policies:

- **Genuine Native Clients on Every OS**: Jetpack Compose + Kotlin on Android; SwiftUI + UIKit / AppKit on iOS and macOS; .NET 8 + WPF + Win32 on Windows.
- **Multi-Engine Routing, Not One-Size-Fits-All**: Probes container profiles, codecs, and display capabilities before playback, routing automatically across native hardware engines (`Media3` / `AVPlayer` / `Media Foundation`), `libVLC`, and `libmpv`, then restoring your default preference afterward.
- **Cinema &amp; Hi-Fi on Equal Footing**: Dedicated lossless music library, non-repeating Shuffle Bag, next-3-track + artwork/lyrics prefetching, 10-band parametric EQ, vinyl / 3D turntable UI, dual dynamic app icons, and native audio tag codecs with safe write-back on all four platforms.
- **Offline-First &amp; Transparent**: Local playback, scanning, tag editing, and downloaded Whisper transcription run completely offline. Online tag matching, subtitle search, and remote AI services are strictly opt-in.

---

## Four-Platform Native Architecture

| Platform | Minimum OS | Native UI Stack | Video Playback Engines | Audio &amp; DSP Stack | On-Device AI &amp; Subtitles | Platform Highlights &amp; Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Android** | Android 7.0+ (`API 24`)<br>`arm64-v8a` / `armeabi-v7a` | Jetpack Compose + Kotlin<br>16 KB page-size aligned | **Media3 / ExoPlayer 1.11.1**<br>+ **libVLC 3.7.7**<br>+ **libmpv 1.0.0** (FFmpeg 8.1 / Anime4K 4.0.1) | 10-band parametric EQ, headroom limiting, APE / WavPack / WMA / DSD (`DSF`/`DFF`) decoding, CUE sheets, Atmos passthrough / PCM fallback | `whisper.cpp v1.9.5` (CPU + Vulkan / OpenCL GPU), LiteRT acoustic model, optional on-demand local `llama.cpp` (`Hy-MT2-1.8B`) | Phone / Tablet / Android TV D-Pad layouts, home screen music widget, Android 11+ seamless refresh rate, PiP, notification live lyrics, dual dynamic icons |
| **iOS / iPadOS** | iOS / iPadOS 17.0+<br>`arm64` | Native SwiftUI + UIKit | **AVPlayer** (VideoToolbox / HDR / DV / AirPlay / PiP)<br>+ **DynamicMobileVLCKit 3.6.1**<br>+ **MPVKit 1.0.0** (LGPL: libmpv / libplacebo / MoltenVK / dav1d / libdovi / Anime4K 4.0.1) | `AVAudioEngine` 10-band parametric EQ + `vDSP` live FFT spectrum, headless `libmpv` fallback for APE / WV / TAK / TTA / DSD, vinyl / 3D turntable | `whisper.cpp v1.8.3` (Metal + CoreML) rolling live captions, Apple on-device speech, iOS 18+ system offline translation | WidgetKit home widgets &amp; Live Activities, 120Hz ProMotion cadence matching, Apple Vision face-aware thumbnails, native AMSMB2, dual icons (`llama.cpp` not bundled) |
| **macOS** | macOS 14.0+ Sonoma<br>Apple Silicon &amp; Intel | Native SwiftUI + AppKit<br>(Not Mac Catalyst) | **AVPlayer**<br>+ **MPVKit 1.0.0** (LGPL, same bundled stack &amp; Anime4K 4.0.1 as iOS) | `AVAudioEngine` 10-band EQ + `vDSP` FFT, dual-pane widescreen vinyl view, macOS menu bar live lyrics, headless `libmpv` lossless fallback | `whisper.cpp v1.8.3` (Metal + CoreML), OpenSubtitles / ASSRT, OpenAI-compatible AI translation, macOS 15+ system offline translation | App Sandbox + Hardened Runtime baseline, native menu bar &amp; shortcuts, drag-and-drop media/CUE/subtitles, `IOPMAssertion` sleep prevention (no bundled libVLC or `llama.cpp`) |
| **Windows** | Windows 10 (`19041+`) / Windows 11 (`x64`) | Native .NET 8 + WPF + Win32<br>(No Electron / WebView) | **Media Foundation** + **LibVLC 3.0.24**<br>+ optional `libmpv-2.dll` (D3D11VA / Anime4K 4.0.1 / HDR tone map / DV software decode) | `NAudio 2.2.1` 10-band parametric EQ + 64-band live FFT, 9 `DrawingContext` visualizers + 3 particle filters, window title bar live lyrics | MKV/MP4 embedded subtitle extraction, online search, optional `whisper.dll` (`>= v1.9.5`, layout-verified) | PerMonitorV2 DPI awareness, DWM dark title bar, Windows SMTC &amp; media keys, single-instance forwarding, full Unihan pinyin search |

---

## Feature Overview

### 1. Multi-Engine Video &amp; Adaptive Dolby Vision

- **Three-Path Dolby Vision Routing**: Inspects container profiles, hardware codecs, and display capabilities before playback. Plays native Dolby Vision on capable displays; routes through `libmpv` + `libdovi` to tone-map dynamic metadata to BT.709/SDR on SDR displays; falls back to compatible base layers when needed.
  > **Compatibility Note**: SDR tone mapping produces watchable, accurate SDR colors rather than native Dolby brightness. Profile 7 currently maps BL + RPU without reconstructing FEL; certain non-backward-compatible Profile 10 AV1 streams may remain unsupported depending on hardware.
- **Real-Time Shaders &amp; Adaptive Downgrade**: Default, Smart Auto, Sharpen, Anime Enhance, Ultra Deband, and Anime4K 4.0.1 (Light / HQ). Smart mode scales to viewport size, frame rate, and device headroom — stepping down automatically on sustained frame drops while pausing heavy background jobs during playback.
- **Unified 6-Mode Aspect Control**: Consistent Fit, Original, Fill, Crop Zoom, 16:9, and 4:3 modes with recomposition-isolated playback controls.
- **Enthusiast Playback Toolbox**:
  - Refresh-rate cadence matching (Android 11+ seamless requests / Apple 120Hz ProMotion)
  - Vertical-drag fine scrubbing &amp; keyframe thumbnail seek previews
  - Continuous playback queue, A–B loop, bookmarks, exact time jump, PiP, touch lock, battery &amp; clock display
  - Independent audio (`±5s`) and primary/secondary subtitle (`±10m`) sync offsets saved per video
  - MKV/MP4 chapter navigation &amp; intro/outro skip, per-video track/subtitle/speed memory
  - Four library views (Folder, List, Grid, Poster Wall), TMDB / Kodi NFO scraping, TV series grouping, and smart exposure/face-aware thumbnail selection

### 2. Hi-Fi Music Studio &amp; Native Tag Engine

- **9 Reorderable Modules**: Recommendations, All Tracks, Playlists, Albums, Artists, Genres, Folders (with one-tap recursive subfolder playback), Favorites, and Recent — reorderable in Settings.
- **Non-Repeating Shuffle Bag &amp; Prefetching**: Never repeats heard or skipped songs within a pass and keeps recently played tracks away from the start of a new pass; prefetches the next 3 tracks plus upcoming covers and lyrics within a bounded disk cache.
- **Hi-Res Lossless Audio &amp; 10-Band Parametric EQ**: Plays FLAC, ALAC, WAV, MP3, AAC, OPUS, OGG, APE, WavPack, WMA, TAK, TTA, DSD (`DSF`/`DFF`), and full-disc `.cue` sheets. Features a 31Hz–16kHz 10-band EQ, ±6 dB preamp, attenuation-only headroom, stereo balance, audio signal path inspector, 9 FFT visualizers, and vinyl / 3D turntable / square artwork styles.
- **System-Wide Live Lyrics &amp; Dual App Icons**: Supports local and custom lyrics/artwork APIs (auth, JSON candidate switching, manual editing, inline bilingual parsing, per-track offset), live lyrics across notifications, lock screen, macOS menu bar, Windows title bar, and mini player bar, 1–5 star ratings (5-star auto-like), duplicate detection, long-audio filter, acoustic similarity roaming, and switchable Cinema / Music-only app icons.
- **Cross-Platform Audio Tag Engine**:
  - Native `ID3v2`, `APEv2`, `FLAC Vorbis`, and `MP4 ilst` codecs on all four platforms clean mojibake, `"?"`-corrupted titles, track prefixes, and MV suffixes without modifying files by default.
  - Manual single-track or whole-album editing with undo/restore; optional safe file write-back for MP3, FLAC, and M4A/ALAC touches metadata blocks only, backed by a 7-day local backup and write journal.
  - Built-in tag health check plus opt-in online matching (OFF by default; queries only title, artist, album, and duration against iTunes, LRCLIB, MusicBrainz, or custom APIs — never uploads audio files).

### 3. On-Device AI Subtitle Workflow &amp; Language Learning

1. **Sidecar &amp; Container Extraction**: Auto-discovers local and remote WebDAV/SMB same-folder subtitles (`SRT`/`ASS`/`SSA`/`VTT`/`TTML`, UTF-8/UTF-16/GB18030) and extracts embedded MKV/MP4 text tracks while preserving native ASS styles and PGS bitmaps.
2. **OpenSubtitles &amp; ASSRT Search**: Use your own API Key/Token for language, year, and season/episode search with optional file hash matching, ASSRT ZIP extraction, and SRT export.
3. **On-Device Whisper Transcription**: SHA-256 verified models running locally via Android Vulkan/OpenCL, Apple Metal/CoreML, or Windows `whisper.dll` — with 3-minute trial runs, segment re-recognition, checkpoint resume, and rolling live transcription.
4. **AI Translation &amp; Sentence Learning Mode**: Pair OpenAI-compatible services or OS offline translation for dual subtitles with independent vertical placement, plus Previous/Repeat/Next sentence and blind-listening hide controls.

### 4. Local Folders, NAS, Private Clouds &amp; Wi-Fi Transfer

- **Local Folders**: Scoped system folder access across all four platforms.
- **SMB2 / SMB3 (NAS)**: Custom ports, Bonjour/mDNS LAN discovery, local loopback Range proxy for instant seeking, and offline video copy to device.
- **WebDAV &amp; `.strm`**: PROPFIND browsing, `.strm` direct link resolution, remote sidecar discovery, and credential-safe redirect validation.
- **Synology Audio Station**: 150k+ track paginated sync with offline instant snapshots, single-track lossless download, LAN backup host auto-failover, and encrypted session reuse (HTTPS-first).
- **Private Cloud Servers**: Native **Emby**, **Jellyfin**, **Subsonic / Navidrome**, and **Plex Music** sections/albums with backup-route failover and unified local+cloud search.
- **Unified 4-Platform Wi-Fi Transfer &amp; QR Sync**: Browser drag-and-drop LAN upload on Android, iOS, macOS, and Windows protected by a per-session 128-bit token &amp; QR code (with port fallback, idle timeout, and size limits), plus QR/sync-code settings migration across devices.

---

## Real Interface Captures

> All captures are real development-build screenshots using synthetic project test media.

<table>
  <tr>
    <td width="50%"><img src="docs/images/tablet-player.webp" alt="Tablet Landscape Video Player" /></td>
    <td width="50%"><img src="docs/images/subtitle-display.webp" alt="Tablet Dual Subtitle Display Settings" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Tablet Landscape Playback · Queue, Quality &amp; Engine Bar</sub></td>
    <td align="center"><sub>Subtitle Display · Dual Positioning &amp; Native Style Preservation</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="25%"><img src="docs/images/video-library.webp" alt="Video Library Views" /></td>
    <td width="25%"><img src="docs/images/quality.webp" alt="Real-Time Picture Enhancement" /></td>
    <td width="25%"><img src="docs/images/music-player.webp" alt="Vinyl Music Player" /></td>
    <td width="25%"><img src="docs/images/music-library.webp" alt="Hybrid Music Search" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Multi-View Video Library</sub></td>
    <td align="center"><sub>Smart &amp; Anime4K Presets</sub></td>
    <td align="center"><sub>Vinyl &amp; Live Spectrum</sub></td>
    <td align="center"><sub>Local + Synology Download</sub></td>
  </tr>
</table>

---

## Privacy Boundaries &amp; Compatibility

- **Release Status**: WujiPlayer is in active multi-platform development and device verification. Signed release binaries with SHA-256 checksums will be published on [GitHub Releases](https://github.com/smxj1314/wuji-player/releases) once verified. Do not install untrusted debug or unsigned packages.
- **No Bundled Content**: WujiPlayer ships no media or third-party catalog — it plays only your local files and personal servers.
- **Offline vs. Online**: Local playback, scanning, tag editing, and downloaded Whisper models operate completely offline. Network requests occur only for user-configured servers or opt-in online features; credentials and API keys are stored encrypted in platform keystores.
- **Hardware Variance**: Codec limits, native HDR/Dolby Vision, Atmos passthrough, display refresh switching, GPU shader frame rates, and Whisper latency vary by hardware, OS policy, and media stream.

---

## Promotional Website &amp; Local Preview

The `docs/` directory hosts the interactive bilingual promotional landing page (dark/light themes, ZH/EN toggle, interactive Cinema multi-engine &amp; Dolby simulator, live Canvas FFT &amp; 10-band EQ vinyl deck, 4-platform spec dossier, and screenshot lightbox), deployed via [`.github/workflows/pages.yml`](.github/workflows/pages.yml):

- Live URL: <https://smxj1314.github.io/wuji-player/> (enable **GitHub Actions** under `Settings → Pages` in this repository)
- Local preview: run `python3 -m http.server 8080 -d docs` and open `http://localhost:8080/`.
