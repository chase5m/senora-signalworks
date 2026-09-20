# Changelog

## 0.4.1

- Fixed station push-to-talk and voice input while the tablet is open.
- Fixed overlapping UI and keyboard call answers.
- Added a waiting-call queue: five callers by default, one on air at a time.
- Van equipment no longer blocks the driving camera.
- Return the packed studio van at its spawn bay or the depot counter.

**Upgrading:** reinstall the included [pma-voice bridge](https://docs.chasedev.dev/signalworks/voice), restart `pma-voice`, then start `chase_bootleg`.

## 0.4.0

- New amber studio UI, listener pages, equipment checklist and directional scanner.
- Song requests can be added straight to the music queue.
- Pause, previous track, queue reordering and broadcast music volume.
- Private cartridge previews and clearer tip and crew controls.

## 0.3.11

- Free release with full Lua and UI source.
- Simplified `config.lua`; advanced settings moved to `config/`.
- Automatic framework and vehicle-key detection. Debug logging off by default.
- Installation and setup guides now at [docs.chasedev.dev](https://docs.chasedev.dev).
