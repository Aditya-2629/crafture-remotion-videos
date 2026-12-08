# STORYBOARD — Video 4: FEAR — "300 Applications, 0 Calls — November Cuts"
Episode 004 · 60s · 1080×1920 · 30fps · 1800 frames · One emotion: FEAR (held end-to-end, fear → hope only in the last 5s)
Built 8 Dec 2026 with Tavily + Exa + Instagram (@anuhar_mystery, research only) + GitHub/Remotion skill (369 lines).

## RADAR evidence (run 8 Dec 2026)
- Tavily query "US job market layoffs H-1B OPT December 2026": 75,321 US job cuts announced Nov 2026, AI cited for 20,992 (Challenger, Gray & Christmas, via Times of India, https://timesofindia.indiatimes.com/education/news/us-companies-announce-75321-job-cuts-in-november-cite-ai-for-28-of-layoffs-figure-jumps-17-times-in-a-month/articleshow/136499084.cms). 71% higher than October, highest November total in 4 years. AI-cited cuts Jan–Nov 2026: 142,393 vs 54,694 a year earlier.
- BLS Employment Situation, 4 Dec 2026 (via Exa / F1Jobs summary of BLS): payrolls −6,000, unemployment 4.0%, healthcare +17,000, Sept+Oct revised down 78,000 combined.
- H-1B 60-day grace: STILL in effect. DHS proposed removing it Sept 2026 (91 Fed. Reg. 57807) — NO final rule published yet. Do NOT present as removed.
- Exa query "recruiter ghosting job seekers 2026": BBC 22 Nov 2026, "Job ghosting" — 86% of UK job hunters ignored (Robert Walters). REJECTED as main topic: UK-focused, not US; kept as secondary pain only.

## Scoring (skill rubric, /100)
Topic: "Nov cuts 75,321, AI blamed for 20,992 — H-1B grace still stands"
- Relevance 5×6=30 · Freshness 5×4=20 · Evidence 4×4=16 · Creative 5×3=15 · Actionability 4×2=8 · Product fit 5×1=5
- **Total: 94/100 — PUBLISH candidate (≥75 and evidence ≥3)**
- Runner-up rejected: Recruiter ghosting — relevance 3, evidence 3 (UK data), total ~68. Not US-verified.

## Emotion research
- Singular EMOTION, not emotions. 1 emotion per video.
- Russell Brunson (IG reel DQzPjscEYwk): Emotion → Logic → Fear. Top third of a page = video for emotion, middle = logic copy, bottom = urgency/fear.
- Jordan Belfort (IG reel DfkCwuYJC2c): sell the feeling, not the product. "Emotion opens the wallet, Logic writes the receipts."
- Mert Kidro (IG reel DY6_QYsoJ9J): more emotion = more views (No Emotion 232 views → Very Emotional 1.3M).
- @anuhar_mystery (research account, 22 posts, 8 Sept 2024, no captions, 1–3 likes, 0 comments): mystery/suspense held end-to-end, original audio ~40s. Pattern to borrow: ONE emotion held, no caption crutch. Pattern NOT to copy: low-engagement, no hook text, no CTA.
- Crafture translation: mascot is faceless — emotion via posture (worried tilt −4°), camera punch-in 1.0×→1.8×, voice, and the REJECTED stamp. No eyes/mouth drawn.

## Full 60s voiceover script (record/generate voiceover4.mp3 to these timings — NOT yet recorded)
| Time | Scene | Speaker / emotion | Dialogue (Hinglish) | On-screen |
|---|---|---|---|---|
| 0–5s | Hook | Dost [worried, fast] | "300 applications… 0 calls. November mein 75,321 logon ki naukri gayi." | "300 applications. 0 calls." kinetic |
| 5–12s | Proof 1 | Hero [serious, slow] | "AI ko blame kiya gaya 20,992 cuts ke liye." | 75,321 card |
| 12–20s | Proof 2 | Hero [serious] | "Unemployment 4.0%. Healthcare mein 17,000 jobs aaye — par tumhare sector mein?" | 20,992 / 4.0% cards |
| 20–28s | Dost | Dost [panicked] | "Bhai, maine to 300 apply kiye… ek call nahi aaya." | Dost card |
| 28–36s | Gatekeeper | Gatekeeper [deadpan] | "Resume padha hi nahi gaya. Keywords match nahi hue." | Gatekeeper card + REJECTED stamp |
| 36–40s | Funnel | Hero [sarcastic pause] | "Funnel dekho — 100 gaye, 8 bache." | Funnel 100% → 8% |
| 40–48s | Fix | Hero [confident] | "Ruk. Darr mat — pehle bottleneck dhoond. H-1B ka 60-day grace abhi bhi hai, koi final rule nahi aaya." | Mascot bubble + ScoreBar 72/100 SAMPLE |
| 48–55s | Fix 2 | Hero [confident, upbeat] | "Resume + LinkedIn, 90+ real US job descriptions se compare — 2 minutes." | "90+ real JDs" + Alex Rivera SAMPLE label |
| 55–60s | CTA | Hero [clear, punchy] | "Darr se plan banao. Check My Job Search." | CTA bar, mascot happy |

## Scene-by-scene (code: src/videos/Video4.jsx)
1. **0–5s (frames 0–150) Hook** — Kinetic headline, mascot worried centre-frame, punch-in. Caption: "November mein 75,321 logon ki naukri gayi."
2. **5–20s (150–600) Proof** — 3 BigNumber cards, staggered FadeIn: 75,321 / 20,992 / 4.0%, sources in labels.
3. **20–40s (600–1200) Bottleneck** — Dost card → Gatekeeper card → spring REJECTED stamp → funnel bars 100% → 8% (illustrative funnel share, labelled as flow, not a stat).
4. **40–55s (1200–1650) Fix** — MascotBubble (grace fact), ScoreBar 72/100 labelled SAMPLE, "90+ real US job descriptions".
5. **55–60s (1650–1800) CTA** — "Darr se plan banao. 2 minutes mein pata karo." Mascot happy, CtaBar "Check My Job Search — crafture.me".

## Brand / rules
Anton headlines + Montserrat captions only (via Shared.jsx font stack), Crafture Green #15803D, Deep Forest #17251F, SAMPLE REPORT • ALEX RIVERA 72/74/64/68, one CTA, WhatsApp guide parked, no GPS Bhai / Visa Bhai names, no invented stats/testimonials, deterministic frame animation only (useCurrentFrame/interpolate/spring, no CSS keyframes, no Math.random, no Date.now).

## Blockers / NOT done
- voiceover4.mp3 does NOT exist — script above is ready to record/generate; <Audio> deliberately NOT wired in Video4.jsx until the file exists.
- No MP4 rendered in this task (see build check below). No Instagram publish (research only). No zip re-made.
