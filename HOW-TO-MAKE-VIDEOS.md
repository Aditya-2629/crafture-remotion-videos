# HOW-TO-MAKE-VIDEOS.md — Crafture Remotion Videos, One Flow

**Ek flow, bas:** Zip upload karo → video directly mil jaye. Muse ki zaroorat nahi, har baar.

Repo: https://github.com/Aditya-2629/crafture-remotion-videos
Actions: https://github.com/Aditya-2629/crafture-remotion-videos/actions

## 1. Video kaise banta hai (2 minute mein samjho)

Ye project React + Remotion hai. Video code se banta hai — timeline editor nahi.
Har video 60 second, portrait 1080×1920, 30fps hai. 4 videos abhi hain:
Video 1 "300 Applications, 0 Calls", Video 2 "ATS Ate My Resume",
Video 3 "LinkedIn Invisible", Video 4 "FEAR — Nov Cuts 75,321 / AI 20,992".

## 2. Naya video chahiye to (sabse common kaam)

1. `src/videos/Video4.jsx` ko copy karo → `src/videos/Video5.jsx` naam do.
2. Andar ka text, numbers aur hook badlo. Numbers hamesha verified source + date ke saath.
   Ek video = ONE emotion (Fear, Relief, Hope — sirf ek).
   5 scenes: Hook 0–5s, Proof 5–20s, Bottleneck 20–40s, Fix 40–55s, CTA 55–60s.
   CTA hamesha ek hi: "Check My Job Search".
3. `src/RemotionRoot.jsx` mein Video5 ko register karo (Video4 wali lines copy karo,
   naam badlo, id `CraftureVideo5` rakho).
4. `package.json` mein `render:5` add karo, aur `render:all` mein `&& npm run render:5` jodo.
   (Ya `render:all` ko chhodo — Actions workflow mein ek render step add karna hoga,
   dekho step 4.)
5. Voiceover abhi mat lagao jab tak `public/audio/voiceover5.mp3` na ho.
   Bina audio ke bhi video render hoga — Video4 aise hi bana hai.

Poora checklist: `NEW-VIDEO-TEMPLATE.md` dekho.

## 3. Zip kaise banaye (Windows)

1. Project folder `crafture-remotion-videos` kholo.
2. **Exclude karo, zip mein mat dalo:** `node_modules` (800 MB), `out` (purane MP4),
   `.git` (agar dikhe to).
3. Baaki sab select karo → right-click → Send to → Compressed (zipped) folder.
4. Zip ka naam: `crafture-remotion-videos-v5.zip` (version badhate jao).

## 4. GitHub se video kaise milega (bina Muse ke)

**Option A — Push se auto-render (sabse aasan, ek baar setup ke baad):**
1. GitHub web pe repo kholo → Add file → Upload files → apni zip ke files
   (ya `git push` agar git installed hai).
2. Push hote hi Actions tab mein "Render Crafture Videos" workflow khud chalega.
3. Khatam hone pe Actions run kholo → neeche Artifacts → `crafture-videos` download karo.
4. Zip ke andar `video1.mp4`, `video2.mp4`, `video3.mp4`, `video4.mp4` milenge.
   Artifacts 30 din tak rehte hain — time pe download kar lo.

**Option B — Bina push ke, manual run:**
Actions tab → "Render Crafture Videos" → Run workflow → Run workflow dabao.
Ye `workflow_dispatch` trigger hai — koi code change nahi chahiye.

**Option C — Video Converter space:**
Usi zip ko Video Converter space mein upload karo → conversion → MP4 download.
Yehi primary path hai jab GitHub Actions available na ho.

## 5. Actions fail ho to kya check kare

1. Actions tab → fail hua run kholo → fail step pe click karo → laal line padho.
2. Sabse common reasons:
   - `voiceover1/2/3.mp3 not found` — Video 1–3 ko voiceover chahiye.
     Fix: `public/audio/` mein MP3 upload karo, ya us video ka render step
     skip karo (workflow mein `continue-on-error: true` hai Video 1–3 pe,
     to Video 4 phir bhi ban jayega).
   - `crafture-mascot-transparent.webp not found` — abhi nahi hota.
     `src/components/Shared.jsx` mein `MASCOT_ASSET_AVAILABLE = false` hai,
     to Mascot ka CSS placeholder render hota hai. Real mascot chahiye to
     `public/assets/crafture-mascot-transparent.webp` upload karo aur
     flag ko `true` kar do.
   - `npm install` fail — dobara Run workflow dabao, kabhi-kabhi network glitch hota hai.
3. Video 4 ka step hamesha pehle chalta hai aur bina audio/mascot ke bhi
   pass hona chahiye — agar wahi fail ho, to log ki pehli error line dekho.

## 6. Kya abhi bhi manual hai (jhooth nahi bolenge)

- **Voiceover:** abhi bhi manual hai — script `STORYBOARD-Video4-Fear.md` mein hai,
  MP3 phone se record karo ya TTS tool se banao, phir `public/audio/` mein dalo.
  Bina voiceover ke video silent banega, par banega zaroor.
- **Mascot webp + voiceover MP3:** ye binary files hain, GitHub connector se
  push nahi hote. Browser se upload karne hote hain (Add file → Upload files),
  ya Video Converter wali zip mein daalne hote hain.
- **Naya topic + script:** trend research aur script abhi bhi Muse se best banta hai,
  par upar wale steps se video banana Muse ke bina bhi ho jayega.
