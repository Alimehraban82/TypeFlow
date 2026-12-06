# Project instructions (TypeFlow — Ali Mehraban)

Windows-first Tauri 2 + React 19 app. Bilingual UI (fa/en). Four sections only:
Home, Live transcription, File transcription, About the Creator.
No Editor, no Settings page, no old About page — their features live in the
Tools side panel (Smart Text, dictionary, timestamps) where applicable.

Rules:
- Keep GPL-3.0-or-later licensing and the TinyASR engine attribution.
- Never reintroduce previous-maintainer branding (names, bundle IDs, URLs).
- Bundle identifier: com.alimehraban.typeflow. Author: Ali Mehraban.
- Backend IPC contract is unchanged: start_recording / start_system /
  stop_recording / transcribe_file / session_audio / save_export /
  caption_register / caption_unregister / caption_publish / runtime_info /
  ffmpeg_status. Do not break command signatures the UI relies on.
- External links (Telegram) must open via the Tauri opener plugin, never
  inside the webview.
- Verify with: `npm test`, `npm run build`, and `cargo test` for touched
  Rust crates. Windows installer smoke test before any release claim.
