# Verification — 28 November 2026

- A separate clean folder installed the locked dependencies with `npm ci --ignore-scripts`. npm reported zero known vulnerabilities at that check.
- Strict TypeScript passed. All seven pinned upstream hashes matched. Across 1,510 actor poses, fixed-bone error was below 0.00000001 units; stationary foot drift was zero. Shared horizon and desktop support checks passed.
- A 30-frame 1920×1080, 30 fps silent render from the clean folder decoded in full. It took about 29 seconds after initialization on the tested PC; performance depends on hardware, fonts and the shot.
- The full portable example rendered all 755 frames (25.167 seconds) at 1920×1080 and 30 fps, with no audio stream or API calls. Full decoding passed; eleven encoded frames covering every shot were inspected. The full render took about 14 minutes on this PC during the session.
- Seven rendered action/insert frames and six exported environment views were visually inspected. This checks the drawing, contacts and camera scales; it does not prove audience retention.
- The included approved 25-second preview has no audio stream. Installation, checking, rendering and gallery generation called no voice or video API.
- Windows was executed in this session. macOS/Linux native packages have not been run here. No listening test is claimed for a silent example.

The public folder was assembled with a whitelist. It contains no private production history, account publishing receipts, credential loaders or paid narration/audio. User credentials enter the optional voice helper through environment variables only.
