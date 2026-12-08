# Crafture — 3 Portrait Remotion Videos (1 min each)

React + Remotion, portrait 1080×1920, 30fps, 60 seconds (1800 frames) each.
You render them yourself with Remotion — no AI video generation needed.

## The 3 videos (different ideas)

1. **Video 1 — "300 Applications, 0 Calls"**
   Hook: 300 applications, 0 calls. Math: 242 applications per posting, 75% filtered by AI, only 2–3% get an interview. Bottleneck: stuck at Recruiter Screen. Fix: Crafture Career GPS vs 90+ real US JDs, sample score 72/100 + 30/60/90 roadmap. CTA: crafture.me

2. **Video 2 — "ATS Ate My Resume"**
   Hook: ATS ate my resume. Funnel: Resume → ATS → Recruiter, 75% filtered in under a second. Fix: Before/After STAR rewrite, real experience preserved. CTA: check your resume against 90+ real US JDs in 2 minutes.

3. **Video 3 — "LinkedIn Invisible"**
   Hook: Recruiters can't find you. Numbers: 82% of US companies use social to find candidates, 8× more likely to be hired via social. Fix: LinkedIn Recruiter SEO — headline, About, skills aligned to real JDs + referrals. CTA: Get found. Get called. crafture.me

All copy is Crafture-real: hero "Applying to 100s of Jobs With No Callbacks? Find Out Why in 2 Minutes", CTA "Check My Job Search", Crafture Green #15803D, Deep Forest #17251F. Sample score 72/100 is labelled SAMPLE in the code comments / on-screen where shown. No fake testimonials or invented placement numbers.

## Setup

```bash
cd crafture-remotion-videos
npm install
npm start          # Remotion Studio — preview all 3
```

## Audio — YES, Remotion se ho jayega

Remotion mein audio built-in hai. Maine teeno videos mein audio add kar diya hai:

```jsx
import { Audio, staticFile } from "remotion";

<Audio src={staticFile("audio/voiceover1.mp3")} />
<Audio src={staticFile("audio/music.mp3")} volume={0.15} />
```

Steps:
1. Apni voiceover MP3 banao (phone se record karo, ya TTS se) — 60 sec ki, script neeche hai
2. `public/audio/voiceover1.mp3`, `voiceover2.mp3`, `voiceover3.mp3` mein daalo
3. Optional background music `public/audio/music.mp3` mein daalo (volume 0.15 pehle se set hai)
4. `npm run render:all` — MP4 mein audio automatically mix ho jayega

Agar koi MP3 missing hai to uski `<Audio>` line comment out kar do, warna render fail hoga.

### Voiceover scripts (60s each, on-screen text se match karte hain)

**Video 1:** "I sent 300 job applications. Got zero calls back. And it wasn't because I wasn't qualified. One US job posting gets 242 applications. 75% of resumes get filtered by AI before a human ever sees them. Only 2 to 3 percent get an interview. My resume was stuck at the recruiter screen. Wrong keywords, no STAR results, LinkedIn wasn't showing up. Crafture compared my resume and LinkedIn against 90-plus real US job descriptions, found my bottleneck in 2 minutes, and gave me a 30, 60, 90 day plan. Find out why in 2 minutes. Crafture Career GPS."

**Video 2:** "ATS ate my resume. It never reached a human. ATS scans for exact job keywords in under a second. Missing keywords means auto-reject. 75 percent get filtered out. Generic resume does not match the job description. That gap is the rejection. Here's the fix — a STAR rewrite. Same experience, clearer story. Check your resume against 90-plus real US job descriptions in 2 minutes. Crafture Career GPS."

**Video 3:** "Recruiters can't find you. Your LinkedIn is invisible in recruiter search. 82 percent of US companies use social media to find candidates who aren't applying. And you're 8 times more likely to be hired when found on social. But only if your headline, About, and skills match what recruiters actually search for. Fix your LinkedIn Recruiter SEO, and get referrals — hiring leaders now prefer referrals over cold applicants. Get found. Get called. Crafture Career GPS."

## Render (portrait MP4)

```bash
npm run render:1   # out/video1.mp4
npm run render:2   # out/video2.mp4
npm run render:3   # out/video3.mp4
npm run render:all
```

Or directly:
```bash
npx remotion render CraftureVideo1 out/video1.mp4
npx remotion render CraftureVideo2 out/video2.mp4
npx remotion render CraftureVideo3 out/video3.mp4
```

## Files

- `src/RemotionRoot.jsx` — 3 compositions, 1080×1920, 1800 frames each
- `src/videos/Video1.jsx` / `Video2.jsx` / `Video3.jsx` — the 3 videos
- `src/components/Shared.jsx` — Shell, FadeIn, BigNumber, Caption, CtaBar, Logo, brand tokens
- `package.json`, `remotion.config.ts`

## Captions / hashtags (use for all 3)

300 applications. 0 calls. It wasn't you — it was the bottleneck.
Find yours in 2 minutes 👇 crafture.me
#JobSearch2026 #CareerTok #ATSResume #JobSearchTips #USJobs #LinkedInTips #CareerGPS

## V2 update — mascot + motion + real human slot (7 Dec 2026)

- **Mascot:** the real Crafture mascot from the logo (green blazer, `public/assets/crafture-mascot-transparent.webp`, copied from the landing repo) now guides every video — worried in the hook/bottleneck, happy in the fix/CTA, with a speech bubble for key lines. It bobs and springs in.
- **Motion:** word-by-word kinetic headlines, a top progress bar (0-60s), animated 72/100 score bar, and a shrinking ATS funnel (100 → 25 → 2) in Video 2.
- **Real human:** NO fake/stock person is used. To show your real face, drop your photo at `public/assets/human.jpg`, then set `USE_HUMAN = true` in `src/components/Shared.jsx`. Hook + CTA scenes will then show your photo in a green round frame instead of the mascot. Default is mascot only.
- Audio, copy, numbers and scene timings are unchanged.
