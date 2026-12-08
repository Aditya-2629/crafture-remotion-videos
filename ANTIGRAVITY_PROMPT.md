# Antigravity CLI Prompt — Render Crafture Remotion Videos to MP4

Copy-paste this whole prompt into Antigravity CLI / Antigravity agent. It renders the 3 portrait videos in this folder to MP4 with audio.

---

## PROMPT (paste this)

You are working in the `crafture-remotion-videos/` folder. This is a React + Remotion project with 3 portrait marketing videos for Crafture Career GPS (US job seekers). Render all 3 to MP4 with audio. Do not change the copy, numbers, or brand colors unless a render fails.

**Project facts:**
- Stack: React 18, Remotion 4, Node. Entry: `src/RemotionRoot.jsx`
- Compositions (all portrait 1080x1920, 30fps, 60 seconds, 1800 frames):
  - `CraftureVideo1` — "300 Applications, 0 Calls" — src/videos/Video1.jsx
  - `CraftureVideo2` — "ATS Ate My Resume" — src/videos/Video2.jsx
  - `CraftureVideo3` — "LinkedIn Invisible" — src/videos/Video3.jsx
- Audio is already wired with Remotion `<Audio>` + `staticFile()`:
  - `public/audio/voiceover1.mp3` → Video 1
  - `public/audio/voiceover2.mp3` → Video 2
  - `public/audio/voiceover3.mp3` → Video 3
  - `public/audio/music.mp3` → optional background music at volume 0.15 (if missing, comment out that `<Audio>` line only, do not delete the voiceover line)
- Brand: Crafture Green #15803D, Deep Forest #17251F, background #F5F7F5, border #E5EAE6. CTA in every video: "Check My Job Search — crafture.me"

**Steps to run, in order:**
1. Verify Node 18+ is installed: `node -v`
2. Install dependencies: `npm install`
3. Preview (optional, do not skip render): `npm start` — check all 3 compositions load, no missing-file errors
4. Render all 3 to MP4:
   ```
   npm run render:all
   ```
   Or individually:
   ```
   npx remotion render CraftureVideo1 out/video1.mp4
   npx remotion render CraftureVideo2 out/video2.mp4
   npx remotion render CraftureVideo3 out/video3.mp4
   ```
5. Verify each output:
   - File exists in `out/`, is 1080x1920, ~60 seconds, has audio (voiceover audible, music low in background)
   - Audio matches the on-screen scenes: Video 1 hook 0-5s / numbers 5-20s / bottleneck 20-40s / fix 40-55s / CTA 55-60s; Videos 2 and 3 follow their scene order in the code
   - If an audio file is missing, report which one and render that video without music only — do not invent a new voiceover
6. If a render fails, fix only the failing import/path, re-run that one composition, and report the exact error + fix. Do not rewrite the scripts, do not change the copy, do not add fake testimonials or invented numbers.

**Deliverables:**
- `out/video1.mp4`, `out/video2.mp4`, `out/video3.mp4` — all portrait, with audio
- A short report: render time per video, file sizes, audio present yes/no per video, and any fixes you made.

**Do NOT:**
- Do not use AI video generation — render only from this Remotion code
- Do not change the 3 scripts, the 242 / 75% / 2-3% / 82% / 8x numbers, or the 72/100 sample score (labelled SAMPLE)
- Do not merge to any Git repo, do not push anything

---

## Quick commands (for you, not Antigravity)

```bash
cd crafture-remotion-videos
npm install
npm run render:all
ls -lh out/
```

## Contents of this zip

- `package.json`, `remotion.config.ts`
- `src/RemotionRoot.jsx`
- `src/videos/Video1.jsx`, `Video2.jsx`, `Video3.jsx`
- `src/components/Shared.jsx`
- `public/audio/voiceover1.mp3`, `voiceover2.mp3`, `voiceover3.mp3`
- `public/audio/README.txt`
- `README.md` (full scripts, captions, hashtags, render steps)
- `ANTIGRAVITY_PROMPT.md` (this file)
