# TypeFlow — Offline Speech to Text for Windows

[فارسی](README.fa.md)

TypeFlow turns Persian and English speech into text on your computer — fully offline.
Open a recording or speak into the microphone, follow the transcript, and export it.

Owner: **Ali Mehraban** · Telegram: [@alimehraban2237](https://t.me/alimehraban2237)

## Sections

- **Home** — pick a recognition language and start
- **Live transcription** — microphone + system-audio captions
- **File transcription** — transcribe audio/video files
- **About the Creator** — contact and app info

## Build on Windows

Prerequisites: Node.js 22, Rust (stable), Tauri 2 prerequisites for Windows,
and FFmpeg on PATH (only needed for Opus and uncommon formats).

```sh
git submodule update --init --recursive
npm ci
npm run tauri -- build
```

The installer (NSIS) is created under
`apps/desktop/src-tauri/target/release/bundle/nsis/`.

## Engine and license

Speech recognition runs locally with the TinyASR engine
([dkaraush/tinyasr](https://github.com/dkaraush/tinyasr), pinned commit `5144cc9`).
The bundled Persian–English recognition and voice-activity models are verified
against pinned SHA-256 hashes before loading.

This project is licensed under **GPL-3.0-or-later**. See [LICENSE](LICENSE).
TinyASR and its models are also GPL-3.0-or-later; their copyright and license
notices are preserved.
