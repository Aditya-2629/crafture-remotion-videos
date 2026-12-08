# AUTO-SETUP PROMPT — Paste this into Antigravity CLI

Copy-paste the whole prompt below into Antigravity. It will auto-setup from the zip and render all 3 videos to MP4. No manual steps needed.

---

## PROMPT (paste this)

I have placed `crafture-remotion-videos.zip` in my current folder. Auto-setup and render all 3 Crafture videos to MP4. Do everything yourself — do not ask me to run commands manually.

**Step 1 — Unzip and enter the project:**
- Find `crafture-remotion-videos.zip` in the current folder (or in Downloads/Desktop if not here — search for it).
- Unzip it to `crafture-remotion-videos/` in this same folder. If the folder already exists, use the existing one and only replace files from the zip — do NOT delete my other files in this folder.
- `cd crafture-remotion-videos`

**Step 2 — Verify the project:**
- Check these files exist: `package.json`, `src/RemotionRoot.jsx`, `src/videos/Video1.jsx`, `src/videos/Video2.jsx`, `src/videos/Video3.jsx`, `src/components/Shared.jsx`, `public/audio/voiceover1.mp3`, `public/audio/voiceover2.mp3`, `public/audio/voiceover3.mp3`
- If `public/audio/music.mp3` is missing, comment out ONLY the music `<Audio>` line in each Video file — keep the voiceover `<Audio>` lines. Do not invent music.
- If `node_modules/` is missing, run `npm install`. If it already exists, skip install and go straight to render.
- Check Node 18+ with `node -v`. If Node is missing, tell me and stop — do not install Node yourself.

**Step 3 — Render all 3 videos (portrait, with audio):**
- Run: `npm run render:all`
- If that script is missing, run these 3:
  ```
  npx remotion render CraftureVideo1 out/video1.mp4
  npx remotion render CraftureVideo2 out/video2.mp4
  npx remotion render CraftureVideo3 out/video3.mp4
  ```
- Each video is 1080x1920 portrait, 30fps, 60 seconds (1800 frames), with voiceover audio mixed in.

**Step 4 — Verify and report:**
- Check `out/video1.mp4`, `out/video2.mp4`, `out/video3.mp4` exist, are 1080x1920, ~60 seconds, and have audio.
- Report: file sizes, duration per video, audio present yes/no, and any error you fixed.
- If a render fails, fix only the failing import/path, re-run only that video, and report the exact error + fix.

**Do NOT:**
- Do not use AI video generation — render only from this Remotion code
- Do not change the scripts, the 242 / 75% / 2-3% / 82% / 8x numbers, the 72/100 SAMPLE score, or the brand colors (#15803D / #17251F)
- Do not add fake testimonials or invented numbers
- Do not push to Git, do not merge anything, do not delete my existing files

**Deliverables I want at the end:**
- `out/video1.mp4`, `out/video2.mp4`, `out/video3.mp4` in the project folder
- A short report in chat: what rendered, how long each file is, and if anything was fixed.

---

## If Antigravity asks "where is the zip?"

Tell it: the zip is in the same folder as this prompt, named `crafture-remotion-videos.zip`. If it is in Downloads, move/copy it to the working folder first, then unzip.

## Quick manual fallback (only if the agent stops)

```bash
cd crafture-remotion-videos
npm install
npm run render:all
ls -lh out/
```
