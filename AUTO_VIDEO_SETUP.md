# AUTO-VIDEO SETUP — Zip daalo, video pao

Tujhe manual render nahi karna hai. 2 tareeke hain — ek baar setup karo, phir bas upload/push karo, video mil jayega.

## Option 1 — GitHub Actions (best: zip upload karo, video download karo)

Ye project mein `.github/workflows/render-videos.yml` pehle se hai. GitHub khud render karega.

**Ek baar setup (5 min):**
1. GitHub pe naya repo banao, naam: `crafture-remotion-videos` (public ya private, koi bhi)
2. Is zip ko unzip karo, aur saari files us repo mein push karo:
   ```
   git init
   git add .
   git commit -m "Crafture videos"
   git branch -M main
   git remote add origin https://github.com/Aditya-2629/crafture-remotion-videos.git
   git push -u origin main
   ```
   Ya GitHub website pe: repo → Add file → Upload files → zip ki saari files drag kar do.
3. Bas. GitHub Actions automatically chalega.

**Video kaise milega:**
- Repo → Actions tab → latest run → Artifacts → `crafture-videos` download karo
- Usme `video1.mp4`, `video2.mp4`, `video3.mp4` honge — 1080x1920, audio ke saath
- Har baar jab tu code/audio change karke push karega, naye videos automatically ban jayenge

**Manual trigger:** Actions → Render Crafture Videos → Run workflow

## Option 2 — Local one-click (Windows, zip folder mein rakho)

1. Zip ko apne `landing page video` folder mein unzip karo
2. `render.bat` pe double-click karo
3. Pehli baar `npm install` khud ho jayega, phir 3 videos render honge
4. Videos `out/` folder mein milenge

## Koi ready-made open repo hai kya?

Nahi bro — aisa koi public repo nahi hai jo tera custom Crafture code + teri voiceover lekar direct video de de. Har creator ko apna code + audio apne repo mein daalna padta hai, aur render workflow wahi karta hai jo maine is zip mein daal diya hai.

Ye zip hi tera ready-made repo hai — bas GitHub pe upload kar, baaki GitHub karega.

## Files in this setup

- `.github/workflows/render-videos.yml` — GitHub Actions auto-render
- `render.bat` — Windows double-click render
- `src/`, `public/audio/` — 3 videos + 3 voiceovers
- `ANTIGRAVITY_PROMPT.md`, `AUTO_SETUP_PROMPT.md` — Antigravity ke liye prompts
