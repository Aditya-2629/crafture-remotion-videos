# NEW-VIDEO-TEMPLATE.md — Naya episode banane ka copy-paste checklist

Video4.jsx ko template banao. Har naye video ke liye ye checklist tick karo.

## 1. Topic (pehle decide karo)

- [ ] Topic: ________________________________________
- [ ] Verified source + date: ________________________ (primary source, ya 2 independent)
- [ ] Numbers jo video mein use honge (sirf verified):
      1. ____________________________________________
      2. ____________________________________________
      3. ____________________________________________
- [ ] Jo claim verify nahi hua, usko video se HATAO. Guess mat dalo.
- [ ] Topic ledger check: ye pain + angle + payoff pehle wale video jaisa to nahi?
      (Same characters/style repeat ho sakta hai, topic nahi.)

## 2. ONE Emotion (sirf ek, poori video mein wahi)

- [ ] Emotion: Fear / Relief / Hope / Frustration / Pride (ek chuno)
- [ ] Dost ka mood: ________________________________
- [ ] Hero ka mood: ________________________________
- [ ] Gatekeeper bole to deadpan, sirf 1–2 lines.

## 3. 5 Scenes — 60s, 1800 frames, 30fps

| Scene | Time | Kya hota hai | Character + Camera |
|---|---|---|---|
| 1. Hook | 0–5s | Ek line, ek frame, open loop | Mascot centre-frame, punch-in |
| 2. Proof | 5–20s | Verified numbers, animated counters | BigNumber cards, fade-in |
| 3. Bottleneck | 20–40s | Dost vs Gatekeeper, REJECTED stamp | Dono react karein, stamp spring |
| 4. Fix | 40–55s | SAMPLE ScoreBar 72/100, solution | Hero point, score bar upar chadhe |
| 5. CTA | 55–60s | Ek hi CTA: "Check My Job Search" | Mascot happy, CtaBar pulse |

- [ ] Har 1–3 second mein kuch change ho raha hai (character / number / camera / cut).
- [ ] Koi scene 4 second se zyada static nahi.
- [ ] Captions 1–4 words per page, active word green #15803D.
- [ ] Fonts: Anton (headlines/numbers) + Montserrat ExtraBold/Black (captions) only.

## 4. Code checklist

- [ ] `src/videos/VideoN.jsx` banaya (Video4.jsx copy karke).
- [ ] `src/RemotionRoot.jsx` mein composition register kiya (id `CraftureVideoN`).
- [ ] `package.json` mein `render:N` + `render:all` update kiya.
- [ ] `.github/workflows/render-videos.yml` mein render step add kiya.
- [ ] `src/episodes/episode-00N-<topic>.json` banaya (sources + score + emotion).
- [ ] Voiceover MP3 NAHI hai to `<Audio>` wire MAT karo (Video4 dekho).
- [ ] Mascot: faceless — aankh/munh mat banao. Emotion posture/tilt/camera/voice se.
- [ ] Sample data label: "SAMPLE REPORT • ALEX RIVERA" — 72/74/64/68.
- [ ] No fake placement counts, no fake testimonials, no invented numbers.

## 5. Render check (bina Muse ke bhi)

- [ ] `npm run render:N` local pe, ya GitHub Actions pe run dekho.
- [ ] Still frame check: hook frame, mid-body, last frame — text cut to nahi,
      safe area (centre 900×1400) ke andar hai?
- [ ] ffprobe: 1080×1920, 30fps, ~60s, audio stream hai ya nahi (note karo).
- [ ] Artifacts se `videoN.mp4` download karke phone pe dekho — bina sound ke
      bhi samajh aana chahiye (captions se).

## 6. Publish mat karo yahan se

- Instagram/YouTube pe publish Muse se nahi karna — research only.
  Video file download karo, apne se post karo.
